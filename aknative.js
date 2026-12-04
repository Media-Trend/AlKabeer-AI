/* إصلاحات خاصة بنسخة الأندرويد المدمجة (بتتحقن وقت البناء فقط) */
(function(){
  var NATIVE = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());

  /* 1) المشاركة عبر شيت المشاركة الأصلي في الأندرويد */
  function shareBridge(){
    if(!NATIVE) return;
    var C=window.Capacitor, Share=C.Plugins&&C.Plugins.Share;
    if(!Share) return;
    var orig = navigator.share ? navigator.share.bind(navigator) : null;
    navigator.share = function(d){
      d = d || {};
      var opts = { title: d.title || '', text: d.text || '', dialogTitle: d.title || 'مشاركة' };
      if(d.url) opts.url = d.url;
      return Share.share(opts).catch(function(err){
        if(orig) return orig(d);
        throw err;
      });
    };
  }

  /* 2) إخفاء زر تثبيت التطبيق جوه التطبيق (التطبيق متثبت أصلاً) */
  function hideInstall(){
    try{
      var btns=document.querySelectorAll('button,a');
      for(var i=0;i<btns.length;i++){
        var t=(btns[i].innerText||'').trim();
        if(t.indexOf('تثبيت التطبيق')>-1 || t.indexOf('تثبيت تطبيق')>-1){
          btns[i].style.display='none';
          btns[i].setAttribute('data-ak-native-hidden','1');
        }
      }
    }catch(e){}
  }


  /* 3) إصلاح زر الإرسال مع الكيبورد العربي جوه الـWebView:
        React بيتجاهل أحداث الكتابة أثناء التركيب (composition)، فحالة النص
        بتفضل فاضية وزر الإرسال بيفضل مقفول. هنا بنعيد إرسال حدث input
        بعد انتهاء التركيب عشان حالة React تتزامن مع النص المكتوب فعلاً. */
  function composerSync(){
    if(!NATIVE) return; /* على الموقع العادي React شغال عادي، مفيش داعي للإصلاح ده */
    try{
      var NATIVE_SET = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;
      function resend(el){
        try{
          if(!el || el.tagName!=='INPUT') return;
          var v = el.value;
          if(typeof v !== 'string') return;
          NATIVE_SET.call(el, v);
          el.dispatchEvent(new Event('input', { bubbles: true }));
        }catch(e){}
      }
      function onEvt(e){
        var el = e.target;
        if(!el || el.tagName!=='INPUT') return;
        var ph = el.getAttribute('placeholder') || '';
        if(ph.indexOf('\u0627\u0633\u0623\u0644') === -1 && ph.indexOf('\u0627\u0633\u0627\u0644') === -1) return;
        if(e.type === 'compositionend') { setTimeout(function(){ resend(el); }, 0); return; }
        if(e.type === 'input' && e.isComposing) return; /* اتركه للـcompositionend */
        setTimeout(function(){ resend(el); }, 0);
      }
      ['compositionend','input','keyup','change','blur'].forEach(function(t){
        document.addEventListener(t, onEvt, true);
      });
    }catch(e){}
  }

  /* 4) الدخول بجوجل جوه التطبيق:
        مسار الـpopup بيتعطل جوه الـWebView (خطأ التخزين المقسّم)، فنفعّل مسار
        الـredirect المدمج في التطبيق (window.__kb) عن طريق علامة kb_twa،
        ونظهر رسالة عربية واضحة لو الرجوع من جوجل مكملش بدل ما الشاشة تسكت. */
  function authFailBanner(msg){
    try{
      var old=document.getElementById('ak-auth-fail');if(old)old.remove();
      var d=document.createElement('div');d.id='ak-auth-fail';
      d.style.cssText='position:fixed;top:12px;left:12px;right:12px;z-index:120;background:#2b1d16;border:1px solid rgba(224,118,69,.6);color:#f5ede0;border-radius:14px;padding:12px 14px;font:600 14px/1.6 system-ui;direction:rtl;text-align:right;box-shadow:0 8px 24px rgba(0,0,0,.35)';
      var s=document.createElement('span');s.textContent=msg;
      var x=document.createElement('button');x.type='button';x.textContent='\u00d7';
      x.style.cssText='float:left;background:none;border:0;color:#e07645;font-size:15px;cursor:pointer;padding:2px 6px';
      x.onclick=function(){d.remove()};
      d.appendChild(x);d.appendChild(s);
      (document.body||document.documentElement).appendChild(d);
      setTimeout(function(){if(d.parentNode)d.remove()},14000);
    }catch(e){}
  }

  function authRedirectFix(){
    if(!NATIVE) return;
    try{ sessionStorage.setItem('kb_twa','1'); }catch(e){}

    /* جوجل رجّعنا بخطأ ظاهر في الهاش */
    try{
      var h=location.hash||'';
      if(h.indexOf('error=')>-1){
        try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}
        authFailBanner('مقدرناش نكمل الدخول بجوجل يا كبير. جرب تاني، ولو تكررت ابعتلنا من "الإبلاغ عن مشكلة".');
      }
    }catch(e){}

    /* لو رجعنا من جوجل ولسه على شاشة الدخول بعد 12 ثانية، يبقى التسجيل مكملش */
    var cameBack=false;
    try{cameBack=(location.hash||'').indexOf('id_token=')>-1;}catch(e){}
    if(!cameBack){try{cameBack=(document.referrer||'').indexOf('https://accounts.google.com')===0;}catch(e){}}
    if(cameBack){
      setTimeout(function(){
        try{
          var btns=document.querySelectorAll('button');
          for(var i=0;i<btns.length;i++){
            if(((btns[i].innerText||'')).indexOf('تسجيل الدخول بإيميل جوجل')>-1){
              authFailBanner('الدخول بجوجل مكملش يا كبير. جرب تضغط الزر تاني، ولو تكررت ابعتلنا من "الإبلاغ عن مشكلة".');
              break;
            }
          }
        }catch(e){}
      },12000);
    }
  }

  var last=0;
  function tick(){
    var now=Date.now();
    if(now-last<1500) return;
    last=now;
    hideInstall();
  }

  function boot(){
    authRedirectFix();
    shareBridge();
    composerSync();
    hideInstall();
    try{ new MutationObserver(tick).observe(document.body,{childList:true,subtree:false}); }catch(e){}
    setInterval(hideInstall,4000);
  }
  if(document.readyState==='complete') setTimeout(boot,300);
  else window.addEventListener('load',function(){ setTimeout(boot,300); });
})();
