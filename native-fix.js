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

  var last=0;
  function tick(){
    var now=Date.now();
    if(now-last<1500) return;
    last=now;
    hideInstall();
  }

  function boot(){
    shareBridge();
    hideInstall();
    try{ new MutationObserver(tick).observe(document.body,{childList:true,subtree:false}); }catch(e){}
    setInterval(hideInstall,4000);
  }
  if(document.readyState==='complete') setTimeout(boot,300);
  else window.addEventListener('load',function(){ setTimeout(boot,300); });
})();
