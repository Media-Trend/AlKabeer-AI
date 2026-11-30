
(function(){
if(window.__akPlus)return;window.__akPlus=1;
var IC={cam:'<svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
img:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 9"/></svg>',
file:'<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>',
draw:'<svg viewBox="0 0 24 24"><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg>',
game:'<svg viewBox="0 0 24 24"><rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><circle cx="15.5" cy="11.5" r=".6"/><circle cx="18" cy="13.5" r=".6"/></svg>',
aud:'<svg viewBox="0 0 24 24"><path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2"/></svg>'};
var m=document.createElement("div");m.id="ak-plus";
m.innerHTML='<div class="qr"><button type="button" class="qb" data-a="cam">'+IC.cam+'<span>الكاميرا</span></button><button type="button" class="qb" data-a="img">'+IC.img+'<span>الصور</span></button><button type="button" class="qb" data-a="file">'+IC.file+'<span>الملفات</span></button></div><div class="sep"></div>'+
'<button type="button" class="li" data-a="draw"><span class="ic">'+IC.draw+'</span><span><div class="t">رسم صورة</div><div class="d">اوصف اللي في بالك وأنا أرسمه</div></span></button>'+
'<button type="button" class="li" data-a="site"><span class="ic">'+IC.game+'</span><span><div class="t">اعمل موقع لشغلك</div><div class="d">موقع جاهز بالواتساب وصورك، تنزّله أو تنشره</div></span></button>'+
'<button type="button" class="li" data-a="game"><span class="ic">'+IC.game+'</span><span><div class="t">لعبة HTML جديدة</div><div class="d">لعبة كاملة تشتغل في المتصفح</div></span></button>'+
'<button type="button" class="li" data-a="aud"><span class="ic">'+IC.aud+'</span><span><div class="t">توليد صوت</div><div class="d">اكتب نص وسمّعه بصوت عالي</div></span></button>';
var toast=document.createElement("div");toast.id="ak-plus-toast";
document.body.appendChild(m);document.body.appendChild(toast);
function msg(t){toast.textContent=t;toast.style.display="block";clearTimeout(msg.t);msg.t=setTimeout(function(){toast.style.display="none"},2600)}
function comp(){return document.querySelector('form input[placeholder*="اسأل"]')}
function setText(v){var i=comp();if(!i)return;var d=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set;d.call(i,v);i.dispatchEvent(new Event("input",{bubbles:true}));i.focus();try{i.setSelectionRange(v.length,v.length)}catch(e){}}
function appInput(){var f=comp()&&comp().closest("form");return f&&f.querySelector('input[type=file]')}
function giveImage(file){var ai=appInput();if(!ai)return msg("مش قادر أضيف الصورة دلوقتي");var dt=new DataTransfer();dt.items.add(file);ai.files=dt.files;ai.dispatchEvent(new Event("change",{bubbles:true}))}
function pick(accept,capture,cb){var i=document.createElement("input");i.type="file";i.accept=accept;if(capture)i.setAttribute("capture",capture);i.style.display="none";document.body.appendChild(i);i.onchange=function(){var f=i.files&&i.files[0];if(f)cb(f);setTimeout(function(){i.remove()},500)};i.click()}
function onFile(f){
 if(/^image\//.test(f.type))return giveImage(f);
 if(/^text\/|json|xml|javascript/.test(f.type)||/\.(txt|md|csv|json|html|css|js|ts|py|java|c|cpp|xml|yml|yaml|log|sql)$/i.test(f.name)){
  if(f.size>200000)return msg("الملف كبير، جرب ملف أصغر من 200KB");
  var r=new FileReader();r.onload=function(){var t=String(r.result||"").slice(0,8000);setText("الملف ("+f.name+"):\n```\n"+t+"\n```\n");};r.readAsText(f);return}
 msg("النوع ده لسه مش مدعوم. جرب صورة أو ملف نصي.")}
function place(){var i=comp(),f=i&&i.closest("form");if(!f)return;var r=f.getBoundingClientRect();m.style.bottom=(window.innerHeight-r.top+10)+"px";var w=m.offsetWidth||340;var right=window.innerWidth-r.right;m.style.right=Math.max(12,Math.min(right,window.innerWidth-w-12))+"px";m.style.left="auto"}
function open(){m.classList.add("on");place()}
function close(){m.classList.remove("on")}
document.addEventListener("click",function(e){
 var b=e.target.closest&&e.target.closest('button[aria-label="إضافة صورة"]');
 if(b){e.preventDefault();e.stopImmediatePropagation();m.classList.contains("on")?close():open();return}
 if(m.classList.contains("on")&&!m.contains(e.target))close()},true);
document.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
window.addEventListener("resize",function(){if(m.classList.contains("on"))place()});
m.addEventListener("click",function(e){var b=e.target.closest("[data-a]");if(!b)return;var a=b.getAttribute("data-a");close();
 if(a==="cam")pick("image/*","environment",onFile);
 else if(a==="img")pick("image/*",null,onFile);
 else if(a==="file")pick("*/*",null,onFile);
 else if(a==="site"){window.akSite&&window.akSite.open()}
 else if(a==="draw")setText("ارسم لي صورة ");
 else if(a==="game")setText("اعمل لي لعبة HTML كاملة في ملف واحد: ");
 else if(a==="aud")setText("اكتب لي نص قصير أقوله بصوت عالي عن: ")});
})();
