from playwright.sync_api import sync_playwright

JS_CLICK_PARTIAL = """(txt) => {
  const bs=[...document.querySelectorAll('button,a')].filter(e=>e.offsetParent!==null);
  const t=bs.find(e=>(e.innerText||'').includes(txt));
  if(!t) return 'notfound';
  t.click(); return 'ok';
}"""

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                        locale='ar-EG', color_scheme='dark', is_mobile=True, has_touch=True)
    page = ctx.new_page()
    page.goto('https://media-trend.github.io/AlKabeer-AI/?sendbug=3', wait_until='domcontentloaded')
    page.wait_for_timeout(5000)
    print('guest:', page.evaluate(JS_CLICK_PARTIAL, 'كضيف'))
    page.wait_for_timeout(2500)

    ins = page.evaluate("""()=>[...document.querySelectorAll('textarea,input,div[contenteditable=true]')].filter(e=>e.offsetParent!==null).map(e=>({tag:e.tagName,ph:e.getAttribute('placeholder')||'',cls:(e.className||'').slice(0,40)}))""")
    print('INPUTS:', ins)
    print('BUTTONS:', page.evaluate("""()=>[...document.querySelectorAll('button')].filter(e=>e.offsetParent!==null).map(e=>({t:(e.innerText||'').slice(0,12),al:e.getAttribute('aria-label')||'',dis:e.disabled}))"""))

    def send_state():
        return page.evaluate("""()=>{
          const bs=[...document.querySelectorAll('button')].filter(e=>e.offsetParent!==null);
          const s=bs.filter(e=>e.querySelector('svg') && (e.className||'').includes('rounded-full'));
          return s.map(e=>({dis:e.disabled, cls:(e.className||'').slice(0,70)}));
        }""")

    print('SEND BEFORE:', send_state())
    box = page.locator('textarea, div[contenteditable=true], input:not([type=password])').last
    box.click()
    page.wait_for_timeout(200)
    box.type('هلا', delay=90)
    page.wait_for_timeout(1000)
    print('VALUE:', page.evaluate("""()=>{const t=document.querySelector('textarea')||document.querySelector('div[contenteditable=true]');return t? (t.value!==undefined?t.value:t.innerText):'none'}"""))
    print('SEND AFTER TYPE:', send_state())
    page.screenshot(path='/downloads/alk-send-typed.png')
    b.close()
