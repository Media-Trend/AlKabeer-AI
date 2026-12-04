(function(){
if(window.__akFix)return;window.__akFix=1;

/* 0) خط عربي حر مدمج جوه التطبيق: Noto Sans Arabic (رخصة SIL Open Font License 1.1)
   الخط متحمّل من ملف محلي جوه التطبيق نفسه، مفيش أي تحميل من الإنترنت. */
try{
  if(!document.getElementById('ak-font')){
    var fst=document.createElement('style');fst.id='ak-font';
    fst.textContent=
      "@font-face{font-family:'AK Arabic';src:url('fonts/NotoSansArabic.woff2') format('woff2');font-weight:100 900;font-style:normal;font-display:swap}"+
      "html,body,body *{font-family:'AK Arabic','Noto Sans Arabic',system-ui,-apple-system,'Segoe UI',sans-serif!important}"+
      "pre,code,kbd,samp{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace!important}"+
      "body{-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;font-weight:500}"+
      ".whitespace-pre-wrap,[class*=\"whitespace-pre-wrap\"]{font-weight:600!important}"+
      "p,li,span,div,input,textarea,button{letter-spacing:0!important}";
    (document.head||document.documentElement).appendChild(fst);
  }
}catch(e){}

/* 0b) جوه التطبيق: نحمّل إصلاحات النسخة الأصلية (مشاركة، إرسال مع كيبورد عربي، إخفاء زر التثبيت) */
try{
  if(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() && !window.__akNative){
    window.__akNative=1;
    var ns=document.createElement('script');ns.src='aknative.js?v=2';ns.async=true;
    (document.head||document.documentElement).appendChild(ns);
  }
}catch(e){}

/* 1) عربي فقط: نقفل الترجمة التلقائية ونسيب الاتجاه ثابت */
try{
  localStorage.setItem('alkabeer_lang','ar');
  var m=document.querySelector('meta[name="google"][content="notranslate"]');
  if(!m){m=document.createElement('meta');m.name='google';m.content='notranslate';document.head.appendChild(m);}
  var fix=function(){
    var r=document.documentElement;
    if(r.getAttribute('translate')!=='no')r.setAttribute('translate','no');
    if(r.getAttribute('lang')!=='ar')r.setAttribute('lang','ar');
    if(r.getAttribute('dir')!=='rtl')r.setAttribute('dir','rtl');
  };
  fix();
  new MutationObserver(fix).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir','translate']});
}catch(e){}

/* 1b) إخفاء زر اللغة بالـCSS عشان ما يرجعش تاني */
try{
  if(!document.getElementById('ak-css')){
    var st=document.createElement('style');st.id='ak-css';
    st.textContent='#ak-lang-btn{display:none!important;visibility:hidden!important;pointer-events:none!important}';
    (document.head||document.documentElement).appendChild(st);
  }
}catch(e){}

/* 2) أسماء المحركات تتشال من النص الظاهر والـ placeholder */
var R=[["Pollinations","استوديو الكبير"],["pollinations","استوديو الكبير"],["Horde","الكبير"],["Groq","سريع"],["Gemini","متقدم"],["Fish Audio","الصوت الصعيدي"],["FISH_AUDIO_API_KEY","مفتاح الصوت الصعيدي"],["GROQ_API_KEY","مفتاح المحرك السريع"],["GEMINI_API_KEY","مفتاح المحرك المتقدم"],["gsk_","مفتاح"],["AIza","مفتاح"],["openai/",""],["gpt-oss",""]];
function scrub(s){if(!s)return s;for(var i=0;i<R.length;i++){if(s.indexOf(R[i][0])>-1)s=s.split(R[i][0]).join(R[i][1]);}return s;}
function scrubDom(){
  var it=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
  while(n=it.nextNode()){var p=n.parentElement;if(!p||/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName))continue;var v=n.nodeValue,s=scrub(v);if(s!==v)n.nodeValue=s;}
  var els=document.querySelectorAll('[placeholder],[aria-label],[title],[alt]');
  for(var i=0;i<els.length;i++){for(var j=0;j<4;j++){var a=['placeholder','aria-label','title','alt'][j];var v2=els[i].getAttribute(a);if(!v2)continue;var s2=scrub(v2);if(s2!==v2)els[i].setAttribute(a,s2);}}
}

/* 3) الأزرار العائمة تتشال من الشاشة الرئيسية وتتنقل جوه الإعدادات */
function floating(){
  return Array.prototype.slice.call(document.querySelectorAll('button')).filter(function(b){
    var st=b.getAttribute('style')||'';
    return /position:\s*fixed/.test(st)&&/(top:\s*64px|top:\s*108px)/.test(st)&&b.id!=='ak-lang-btn';
  });
}
function hideFloating(){
  var f=floating();
  for(var i=0;i<f.length;i++){f[i].style.display='none';f[i].setAttribute('data-ak-parked','1');}
  var l=document.getElementById('ak-lang-btn');if(l){l.style.display='none';l.setAttribute('data-ak-off','1');l.remove();}
}
function settingsPanel(){
  var dlg=document.querySelector('[role="dialog"]');
  if(dlg){
    var t=(dlg.innerText||'');
    if(t.indexOf('الإعدادات')>-1||t.indexOf('إعدادات')>-1)return dlg;
  }
  /* لوحة الضبط والمحركات في درج السايدبار (مش role=dialog) */
  var els=document.querySelectorAll('span,div,h2');
  for(var i=0;i<els.length;i++){
    var el=els[i];
    if(el.children.length===0&&(el.textContent||'').trim()==='الضبط والمحركات'){
      var n=el;
      for(var j=0;j<6&&n;j++){
        if(n.className&&String(n.className).indexOf('overflow-y-auto')>-1)return n;
        n=n.parentElement;
      }
      return el.parentElement;
    }
  }
  return null;
}
var AK_TOOL_OPENERS=[
  ['التذكيرات','akReminders'],
  ['المهام والتقدم','akTasks'],
  ['ملفات جوجل','akDocs'],
  ['مبرمج المشاريع','akDev']
];
function injectTools(){
  var dlg=settingsPanel();if(!dlg)return;
  if(dlg.querySelector('#ak-tools-sec'))return;
  var sec=document.createElement('div');sec.id='ak-tools-sec';
  sec.style.cssText='margin:12px 0;padding:10px;border:1px solid rgba(194,135,30,.28);border-radius:14px;';
  var h=document.createElement('div');h.textContent='أدوات سريعة';h.style.cssText='font-weight:700;margin-bottom:8px;';
  sec.appendChild(h);
  var added=0;
  for(var i=0;i<AK_TOOL_OPENERS.length;i++){
    (function(label,globalName){
      var api=window[globalName];
      if(!api||typeof api.open!=='function')return;
      var row=document.createElement('button');row.type='button';
      row.style.cssText='display:flex;width:100%;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;margin:6px 0;border-radius:12px;border:1px solid rgba(194,135,30,.25);background:rgba(255,255,255,.03);color:inherit;font:600 14px/1.2 system-ui,sans-serif;';
      row.innerHTML='<span>'+label+'</span><span style="opacity:.7">›</span>';
      row.onclick=function(){
        try{api.open();}catch(e){}
        /* اقفل الإعدادات عشان لوحة الأداة تبان */
        try{
          var cb=dlg.querySelector('button[aria-label="إغلاق"],button[aria-label="Close"],button[aria-label="اغلاق"]');
          if(cb)cb.click();
        }catch(e){}
      };
      sec.appendChild(row);added++;
    })(AK_TOOL_OPENERS[i][0],AK_TOOL_OPENERS[i][1]);
  }
  if(!added)return;
  var body=dlg.querySelector('[class*="overflow"]')||dlg;
  body.appendChild(sec);
}

/* 4) جير السايدبار = إعدادات المستخدم */
function gear(){
  var btns=Array.prototype.slice.call(document.querySelectorAll('aside button, [class*="sidebar"] button'));
  for(var i=0;i<btns.length;i++){
    var b=btns[i];
    var svg=b.querySelector('svg');if(!svg)continue;
    var d=(svg.innerHTML||'');
    if(d.indexOf('M12')<0&&d.length>400)continue;
    var r=b.getBoundingClientRect();
    if(r.width<20||r.width>64)continue;
    if(b.dataset.akGear)continue;
    var near=b.closest('div');
    if(!near||!near.innerText||near.innerText.indexOf('@')<0)continue;
    b.dataset.akGear='1';
    b.setAttribute('aria-label','إعدادات المستخدم');
    b.setAttribute('title','إعدادات المستخدم');
    var lab=document.createElement('span');
    lab.textContent='إعدادات المستخدم';
    lab.style.cssText='margin-inline-start:8px;font:600 12px/1 system-ui,sans-serif;opacity:.85;';
    b.appendChild(lab);
  }
}

/* 5) علامة المزوّد على الصور المولّدة تتغطى */
function cover(){
  var imgs=document.querySelectorAll('img');
  for(var i=0;i<imgs.length;i++){
    var im=imgs[i];if(im.dataset.akCov)continue;
    var src=String(im.currentSrc||im.src||'');
    if(src.indexOf('pollinations')<0&&src.indexOf('/img?')<0)continue;
    var p=im.parentElement;if(!p)continue;
    im.dataset.akCov='1';
    var st=document.createElement('div');
    st.style.cssText='position:absolute;inset-inline:0;bottom:0;height:26px;pointer-events:none;background:linear-gradient(to top,rgba(0,0,0,.72),rgba(0,0,0,0));border-bottom-left-radius:14px;border-bottom-right-radius:14px;';
    if(getComputedStyle(p).position==='static')p.style.position='relative';
    p.appendChild(st);
  }
}

/* 6) تسميات أزرار الإجابة بالعربي بدل Excel/Word/PDF */
var AK_LABELS={'Excel':'إكسل','Word':'وورد','PDF':'بي دي إف','Copy':'نسخ','Share':'مشاركة','New chat':'محادثة جديدة','Send':'إرسال'};
function labels(){
  try{
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null);
    var n;
    while((n=w.nextNode())){
      var t=(n.nodeValue||'').trim();
      if(!t||!AK_LABELS[t])continue;
      n.nodeValue=(n.nodeValue||'').replace(t,AK_LABELS[t]);
    }
  }catch(e){}
}

function all(){try{hideFloating();scrubDom();injectTools();gear();cover();labels();}catch(e){}}
var _last=0;
function schedule(){
  var now=Date.now();
  if(now-_last<2000)return;
  _last=now;
  setTimeout(function(){try{all();}catch(e){}},0);
}
function boot(){
  /* أول تمريرة بعد ما الصفحة تهدى، وبعدها مراقبة خفيفة على إضافة عناصر فقط */
  setTimeout(function(){
    try{all();}catch(e){}
    try{
      var mo=new MutationObserver(schedule);
      mo.observe(document.body,{childList:true,subtree:false});
    }catch(e){}
    setInterval(function(){try{all();}catch(e){}},8000);
  },3000);
}
if(document.readyState==='complete')boot();else window.addEventListener('load',boot);
})();
