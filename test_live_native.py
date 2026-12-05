from playwright.sync_api import sync_playwright

URL = 'https://media-trend.github.io/AlKabeer-AI/?nat=1'
STUB = """
window.Capacitor = {
  isNativePlatform: function(){ return true; },
  getPlatform: function(){ return 'android'; },
  Plugins: { Share: { share: function(){ return Promise.resolve(); } } }
};
"""

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                        locale='ar-EG', color_scheme='dark', is_mobile=True, has_touch=True)
    ctx.add_init_script(STUB)
    page = ctx.new_page()
    reqs = []
    page.on('request', lambda r: reqs.append(r.url) if 'aknative' in r.url else None)
    page.goto(URL, wait_until='domcontentloaded')
    page.wait_for_timeout(6000)
    print('aknative requested:', reqs[:2])
    print('shim present:', page.evaluate("()=>!!window.__akNative"))
    print('guest:', page.evaluate("()=>{const t=[...document.querySelectorAll('button')].find(e=>(e.innerText||'').includes('كضيف'));if(t){t.click();return 'ok'}return 'notfound'}"))
    page.wait_for_timeout(2500)

    def st():
        return page.evaluate("""()=>{
          const inp=[...document.querySelectorAll('input')].filter(e=>e.offsetParent!==null)[0];
          if(!inp) return 'no-input';
          const wrap=inp.closest('div').parentElement;
          return {value: inp.value, disabled: [...wrap.querySelectorAll('button')].map(e=>e.disabled)};
        }""")
    print('BEFORE:', st())
    page.evaluate("""()=>{
      const inp=[...document.querySelectorAll('input')].filter(e=>e.offsetParent!==null)[0];
      const setter=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;
      setter.call(inp,'هلا');
      inp.dispatchEvent(new CompositionEvent('compositionstart',{bubbles:true}));
      inp.dispatchEvent(new CompositionEvent('compositionend',{bubbles:true,data:'هلا'}));
    }""")
    page.wait_for_timeout(900)
    print('AFTER (native shim from live site):', st())
    page.screenshot(path='/downloads/alk-live-native-send.png')
    b.close()
