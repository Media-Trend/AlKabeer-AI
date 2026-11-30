(function(){document.addEventListener("click",function(e){var t=e.target&&e.target.closest?e.target.closest("aside button[aria-label='الإعدادات']"):null;if(!t||t.id==="ak-set-nav"||window.__akPass)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();var a=t.closest("aside");var c=a&&a.querySelector("button");if(c&&c!==t)c.click();setTimeout(function(){var u=[].slice.call(document.querySelectorAll("button")).filter(function(b){return (b.getAttribute("aria-label")||"").indexOf("حساب المستخدم")>-1})[0];if(u)u.click();},400);},true);})();(function(){
var TO="media.trendd@gmail.com";
var st=document.createElement("style");
st.textContent="#ak-fb{position:fixed;inset:0;z-index:80;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.5);padding:16px}#ak-fb.on{display:flex}#ak-fb .bx{width:100%;max-width:420px;border-radius:20px;padding:18px;background:#f6efe2;color:#231810;border:1px solid rgba(35,24,16,.12);box-shadow:0 12px 40px rgba(0,0,0,.35);direction:rtl;font-family:inherit}.dark #ak-fb .bx{background:#18181b;color:#f5ede0;border-color:rgba(255,255,255,.1)}#ak-fb h3{margin:0 0 4px;font-size:17px;font-weight:700}#ak-fb p{margin:0 0 12px;font-size:13px;opacity:.7}#ak-fb textarea{width:100%;min-height:120px;resize:vertical;border-radius:12px;padding:10px;font:inherit;font-size:14px;background:rgba(127,127,127,.1);color:inherit;border:1px solid rgba(127,127,127,.3);outline:none;direction:rtl}#ak-fb .row{display:flex;gap:8px;margin-top:12px}#ak-fb button{flex:1;padding:10px;border-radius:12px;border:0;font:inherit;font-weight:600;cursor:pointer}#ak-fb .go{background:#b55224;color:#fff}#ak-fb .no{background:rgba(127,127,127,.18);color:inherit}";
document.head.appendChild(st);
var d=document.createElement("div");d.id="ak-fb";
d.innerHTML='<div class="bx"><h3>الإبلاغ عن مشكلة</h3><p>قولنا إيه المشكلة أو رأيك، وهتوصل لفريق Media Trend.</p><textarea id="ak-fb-t" placeholder="اكتب ملاحظتك هنا..."></textarea><div class="row"><button class="no" type="button" id="ak-fb-c">إلغاء</button><button class="go" type="button" id="ak-fb-s">إرسال</button></div></div>';
document.body.appendChild(d);
function close(){d.classList.remove("on")}
d.addEventListener("click",function(e){if(e.target===d)close()});
document.getElementById("ak-fb-c").onclick=close;
document.getElementById("ak-fb-s").onclick=function(){var t=document.getElementById("ak-fb-t").value.trim();if(!t){document.getElementById("ak-fb-t").focus();return}
var body=t+"\n\n---\nAlKabeer AI | "+location.href+"\n"+navigator.userAgent;
var sb=document.getElementById("ak-fb-s"),ta=document.getElementById("ak-fb-t");sb.disabled=true;sb.textContent="جاري الإرسال...";
function fin(ok){sb.disabled=false;if(ok){sb.textContent="تم الإرسال ✓";setTimeout(function(){sb.textContent="إرسال";ta.value="";close()},1100)}else{sb.textContent="إرسال";window.location.href="mailto:"+TO+"?subject="+encodeURIComponent("الإبلاغ عن مشكلة - AlKabeer AI")+"&body="+encodeURIComponent(body);close()}}
var _ac=new AbortController(),_tm=setTimeout(function(){_ac.abort()},12000);fetch("https://formsubmit.co/ajax/"+TO,{signal:_ac.signal,method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({_subject:"الإبلاغ عن مشكلة - AlKabeer AI",_captcha:"false",_template:"table",message:t,page:location.href,device:navigator.userAgent})}).then(function(r){return r.json().catch(function(){return {}}).then(function(j){clearTimeout(_tm);fin(r.ok&&String(j.success)!=="false")})}).catch(function(){clearTimeout(_tm);fin(false)});};
function inject(){var all=[].slice.call(document.querySelectorAll("button"));var add=all.filter(function(b){return b.textContent.indexOf("إضافة إيميل أو حساب آخر")>-1})[0];if(!add||document.getElementById("ak-fb-item"))return;
var b=add.cloneNode(true);b.id="ak-fb-item";b.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span>الإبلاغ عن مشكلة</span>';
b.onclick=function(e){e.preventDefault();e.stopPropagation();add.parentNode&&add.parentNode.querySelectorAll&&0;d.classList.add("on");document.getElementById("ak-fb-t").focus();};
add.parentNode.insertBefore(b,add.nextSibling);
var s=add.cloneNode(true);s.id="ak-share-item";s.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg><span>مشاركة التطبيق</span>';
s.onclick=function(e){e.preventDefault();e.stopPropagation();var u="https://media-trend.github.io/AlKabeer-AI/";var sp=s.querySelector("span");
function done(m){sp.textContent=m;setTimeout(function(){sp.textContent="مشاركة التطبيق"},1800)}
function cp(){try{navigator.clipboard.writeText(u).then(function(){done("تم نسخ الرابط ✓")},function(){prompt("انسخ الرابط",u)})}catch(x){prompt("انسخ الرابط",u)}}
if(navigator.share){navigator.share({title:"AlKabeer AI",text:"جرب كبير، مساعد Media Trend الذكي",url:u}).catch(function(er){if(!er||er.name!=="AbortError")cp()})}else cp();};
b.parentNode.insertBefore(s,b.nextSibling);}
var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(inject,60)}).observe(document.documentElement,{childList:true,subtree:true});inject();
})();(function(){
var P={
help:["مساعدة","<li>اكتب سؤالك في خانة الرسالة وابعته، والكبير يرد عليك.</li><li>زر الإيقاف بيوقف الرد وهو بيتكتب.</li><li>\"محادثة جديدة\" من القايمة الجانبية تبدأ حوار من الأول.</li><li>\"الإعدادات\" فوق فيها المحرك والمظهر والصوت.</li><li>واجهت مشكلة؟ من قايمة الحساب اختار \"الإبلاغ عن مشكلة\".</li>"],
about:["لمحة عن التطبيق","<li>AlKabeer AI (الكبير): مساعد ذكي بالعربي.</li><li>تصميم وتطوير يوسف الفاوي وفريق Media Trend.</li><li>محادثاتك بتتحفظ على جهازك.</li><li>الرابط: media-trend.github.io/AlKabeer-AI</li>"],
upd:["التحديثات","<li>واجهة جديدة أهدى وأنضف، فاتح وداكن.</li><li>\"الإعدادات\" بقت فوق وبتتكتب بالاسم.</li><li>زر إيقاف الرد أثناء الكتابة.</li><li>قايمة الحساب: إضافة إيميل أو حساب، الإبلاغ عن مشكلة، مشاركة التطبيق.</li><li>مساعدة ولمحة عن التطبيق وصفحة التحديثات.</li>"]};
var st=document.createElement("style");
st.textContent="#ak-info{position:fixed;inset:0;z-index:80;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.5);padding:16px}#ak-info.on{display:flex}#ak-info .bx{width:100%;max-width:420px;border-radius:20px;padding:18px;background:#f6efe2;color:#231810;border:1px solid rgba(35,24,16,.12);box-shadow:0 12px 40px rgba(0,0,0,.35);direction:rtl;font-family:inherit}.dark #ak-info .bx{background:#18181b;color:#f5ede0;border-color:rgba(255,255,255,.1)}#ak-info h3{margin:0 0 10px;font-size:17px;font-weight:700}#ak-info ul{margin:0 0 12px;padding:0 18px 0 0;font-size:14px;line-height:1.9;list-style:disc}#ak-info button{width:100%;padding:10px;border-radius:12px;border:0;font:inherit;font-weight:600;cursor:pointer;background:rgba(127,127,127,.18);color:inherit}";
document.head.appendChild(st);
var d=document.createElement("div");d.id="ak-info";
d.innerHTML='<div class="bx"><h3 id="ak-info-h"></h3><ul id="ak-info-b"></ul><button type="button" id="ak-info-c">تمام</button></div>';
document.body.appendChild(d);
function close(){d.classList.remove("on")}
d.addEventListener("click",function(e){if(e.target===d)close()});
document.getElementById("ak-info-c").onclick=close;
var ICON={help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>',about:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',upd:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>'};
function mk(after,k){var id="ak-info-"+k;if(document.getElementById(id))return after;var b=after.cloneNode(true);b.id=id;
b.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+ICON[k]+'</svg><span>'+P[k][0]+'</span>';
b.onclick=function(e){e.preventDefault();e.stopPropagation();document.getElementById("ak-info-h").textContent=P[k][0];document.getElementById("ak-info-b").innerHTML=P[k][1];d.classList.add("on")};
after.parentNode.insertBefore(b,after.nextSibling);return b}
function inject(){var s=document.getElementById("ak-share-item");if(!s||document.getElementById("ak-info-help"))return;var x=mk(s,"help");x=mk(x,"about");mk(x,"upd")}
var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(inject,80)}).observe(document.documentElement,{childList:true,subtree:true});inject();
})();(function(){var s=document.createElement("button");s.id="ak-stop";s.type="button";s.setAttribute("aria-label","إيقاف الرد");s.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="5" width="14" height="14" rx="2.5"/></svg><span>إيقاف الرد</span>';s.onclick=function(){try{window.akAC&&window.akAC.abort()}catch(e){}};var st=document.createElement("style");st.textContent="#ak-stop{display:none;position:fixed;left:50%;bottom:92px;transform:translateX(-50%);z-index:60;align-items:center;gap:8px;padding:9px 18px;border-radius:999px;border:1px solid rgba(181,82,36,.45);background:#f6efe2;color:#b55224;font:600 14px inherit;cursor:pointer;box-shadow:0 4px 18px rgba(0,0,0,.18)}html.dark #ak-stop,.dark #ak-stop{background:#18181b;color:#e07645;border-color:rgba(224,118,69,.5)}html[data-ak-busy] #ak-stop{display:inline-flex}";document.head.appendChild(st);document.body.appendChild(s);})();
(function(){
function hide(a){Array.prototype.forEach.call(a.querySelectorAll("button"),function(x){var t=x.textContent;if(x.id!=="ak-set-nav"&&(t.indexOf("ورشة الأكواد")>-1||t.indexOf("استوديو الصور")>-1)&&x.style.display!=="none")x.style.display="none";});}
function add(){
  var a=document.querySelector("aside.relative.z-10");if(!a)return;hide(a);
  if(a.querySelector("#ak-set-nav"))return;
  var gear=a.querySelector('button[aria-label="الإعدادات"]');if(!gear)return;
  var studio=Array.prototype.find.call(a.querySelectorAll("button"),function(b){return b.textContent.indexOf("استوديو الصور")>-1});
  if(!studio)return;
  var b=studio.cloneNode(true);b.id="ak-set-nav";b.style.display="";
  b.className=b.className.replace(/bg-\[#e8dcc8\]|text-\[#b55224\]/g,"");
  b.setAttribute("aria-label","الإعدادات");
  b.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg><span>الإعدادات</span>';
  b.onclick=function(e){e.preventDefault();e.stopPropagation();window.__akPass=1;try{gear.click()}finally{window.__akPass=0}};
  studio.parentNode.appendChild(b);
}
var t;function sched(){clearTimeout(t);t=setTimeout(add,60);}
new MutationObserver(sched).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener("DOMContentLoaded",add);add();
})();

