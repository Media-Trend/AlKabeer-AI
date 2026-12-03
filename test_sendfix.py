from playwright.sync_api import sync_playwright

BASE = 'http://127.0.0.1:8765/www/index.html'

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
    page.goto(BASE, wait_until='domcontentloaded')
    page.wait_for_timeout(5000)
    print('guest:', page.evaluate("()=>{const t=[...document.querySelectorAll('button')].find(e=>(e.innerText||'').includes('كضيف'));if(t){t.click();return 'ok'}return 'notfound'}"))
    page.wait_for_timeout(2500)

    def send_disabled():
        return page.evaluate("""()=>{
          const inp=[...document.querySelectorAll('input')].filter(e=>e.offsetParent!==null)[0];
          if(!inp) return 'no-input';
          const wrap=inp.closest('div').parentElement;
          const bs=[...wrap.querySelectorAll('button')];
          return {value: inp.value, disabled: bs.map(e=>e.disabled)};
        }""")

    print('BEFORE:', send_disabled())

    # Simulate what the Android keyboard does and React misses:
    # the value changes with NO input event at all (composition only), then compositionend fires.
    page.evaluate("""()=>{
      const inp=[...document.querySelectorAll('input')].filter(e=>e.offsetParent!==null)[0];
      const setter=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;
      setter.call(inp,'هلا');
      inp.dispatchEvent(new CompositionEvent('compositionstart',{bubbles:true}));
      inp.dispatchEvent(new CompositionEvent('compositionend',{bubbles:true, data:'هلا'}));
      return 'simulated';
    }""")
    page.wait_for_timeout(900)
    print('AFTER COMPOSITIONEND (shim should resync):', send_disabled())
    page.screenshot(path='/downloads/alk-send-shim-test.png')
    b.close()
