
(function(){"use strict";
var AKS_CSS=":root{\n  --bg:#171310; --card:#221c16; --line:#3a2f24;\n  --gold:#e5a93d; --gold2:#c2871e; --sand:#f2e7d5; --mut:#b8a88f;\n  --wa:#25d366;\n}\n*{margin:0;padding:0;box-sizing:border-box}\nhtml{scroll-behavior:smooth}\nbody{font-family:'Cairo',system-ui,sans-serif;background:var(--bg);color:var(--sand);line-height:1.8}\n.wrap{max-width:980px;margin:0 auto;padding:0 20px}\n\n/* hero */\nheader{position:relative;overflow:hidden;text-align:center;padding:88px 20px 64px;\n  background:\n    radial-gradient(700px 340px at 85% -10%, rgba(229,169,61,.16), transparent 60%),\n    radial-gradient(600px 300px at 10% 110%, rgba(194,135,30,.12), transparent 60%),\n    linear-gradient(180deg,#1e1712,#171310);}\nheader::before{content:\"\";position:absolute;inset:0;opacity:.5;pointer-events:none;\n  background-image:repeating-linear-gradient(45deg,transparent 0 22px,rgba(229,169,61,.045) 22px 24px);}\n.badge{display:inline-block;border:1px solid var(--line);background:#241c15;color:var(--gold);\n  border-radius:999px;padding:6px 18px;font-size:14px;font-weight:700;margin-bottom:22px}\nh1{font-size:clamp(34px,6vw,56px);font-weight:900;line-height:1.3}\nh1 span{color:var(--gold)}\n.sub{color:var(--mut);font-size:clamp(16px,2.6vw,20px);max-width:640px;margin:14px auto 30px}\n.cta{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}\n.btn{display:inline-flex;align-items:center;gap:10px;text-decoration:none;font-weight:800;\n  border-radius:14px;padding:14px 30px;font-size:17px;transition:transform .15s,box-shadow .15s}\n.btn:active{transform:scale(.97)}\n.btn-wa{background:var(--wa);color:#062b16;box-shadow:0 8px 26px rgba(37,211,102,.28)}\n.btn-wa:hover{box-shadow:0 10px 32px rgba(37,211,102,.42)}\n.btn-tel{background:transparent;color:var(--sand);border:1.5px solid var(--line)}\n.btn-tel:hover{border-color:var(--gold)}\n\n/* sections */\nsection{padding:56px 0}\nh2{font-size:clamp(24px,4.4vw,34px);font-weight:900;text-align:center;margin-bottom:8px}\nh2::after{content:\"\";display:block;width:64px;height:4px;border-radius:2px;background:var(--gold);margin:12px auto 0}\n.lead{text-align:center;color:var(--mut);margin-bottom:36px}\n\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}\n.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:24px 22px;transition:border-color .2s,transform .2s}\n.card:hover{border-color:var(--gold2);transform:translateY(-3px)}\n.card .ic{width:46px;height:46px;border-radius:12px;background:rgba(229,169,61,.12);\n  display:flex;align-items:center;justify-content:center;font-size:22px;margin-bottom:12px}\n.card h3{font-size:19px;font-weight:800;margin-bottom:6px}\n.card p{color:var(--mut);font-size:15px}\n\n/* why */\n.why{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;text-align:center}\n.why div{background:#1d1712;border:1px solid var(--line);border-radius:14px;padding:20px 12px}\n.why b{display:block;font-size:26px;color:var(--gold);margin-bottom:4px}\n.why span{color:var(--mut);font-size:14px}\n\n/* contact strip */\n.strip{background:linear-gradient(135deg,#241c15,#1c1611);border:1px solid var(--line);\n  border-radius:22px;padding:40px 28px;text-align:center}\n.strip h2::after{margin-bottom:0}\n.strip p{color:var(--mut);margin:10px 0 24px}\n.phone-big{font-size:clamp(22px,4.5vw,30px);font-weight:900;color:var(--sand);text-decoration:none;letter-spacing:1px;direction:ltr;display:inline-block}\n.phone-big:hover{color:var(--gold)}\n\nfooter{text-align:center;color:#7a6b5d;font-size:13px;padding:28px 16px;border-top:1px solid var(--line)}\n\n/* floating whatsapp */\n.wa-float{position:fixed;bottom:18px;inset-inline-start:18px;z-index:50;width:58px;height:58px;border-radius:50%;\n  background:var(--wa);display:flex;align-items:center;justify-content:center;\n  box-shadow:0 8px 24px rgba(37,211,102,.4);text-decoration:none}\n.wa-float svg{width:30px;height:30px;fill:#062b16}\n.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}.gal a{display:block;border-radius:14px;overflow:hidden;border:1px solid rgba(229,169,61,.25);aspect-ratio:4/5;background:#1a1a1a}.gal img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .3s}.gal a:hover img{transform:scale(1.04)}";
var AKS_WA="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 13.9c-.2.6-1.2 1.1-1.7 1.2-.5 0-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l1-1.2c.2-.3.4-.2.7-.1l2 .9c.3.2.5.3.6.4 0 .1 0 .6-.2 1.1Z";

/* ===== منشئ المواقع: اعمل موقع لشغلك ===== */
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function digits(s){return String(s||"").replace(/[٠-٩]/g,function(c){return String(c.charCodeAt(0)-1632)}).replace(/[۰-۹]/g,function(c){return String(c.charCodeAt(0)-1776)})}
function normPhone(s){var d=digits(s).replace(/[^0-9]/g,"");if(!d)return"";if(d.indexOf("00")===0)d=d.slice(2);if(d.length===11&&d.charAt(0)==="0")d="20"+d.slice(1);else if(d.length===10&&d.charAt(0)==="1")d="20"+d;if(d.length<11||d.length>15)return"";return d}
function showPhone(p){return p&&p.indexOf("20")===0&&p.length===12?"0"+p.slice(2):"+"+p}
var KINDS=[
{k:"paint",n:"نقاشة وديكور وتشطيبات",tag:"شغل نضيف وتسليم في الميعاد",sv:["دهانات داخلية","دهانات خارجية","ورق حائط","ديكورات وجبس","تشطيب كامل"]},
{k:"food",n:"مطعم أو كافيه",tag:"أكل طازة وطعم يرجّعك تاني",sv:["وجبات رئيسية","مشروبات","حلويات","طلبات خارجية","حجز مناسبات"]},
{k:"fix",n:"مقاول أو صيانة (سباكة / كهرباء)",tag:"صيانة سريعة وشغل مضمون",sv:["سباكة","كهرباء","صيانة منزلية","تركيبات","طوارئ"]},
{k:"shop",n:"محل أو تجارة",tag:"منتجات مختارة بسعر مناسب",sv:["منتجات متنوعة","عروض مستمرة","توصيل للمنازل","ضمان وخدمة بعد البيع"]},
{k:"med",n:"عيادة أو خدمات طبية",tag:"رعاية بتهتم بيك",sv:["كشف وتشخيص","متابعة الحالات","استشارات","حجز مواعيد"]},
{k:"other",n:"حاجة تانية",tag:"خدمة بنهتم بيها",sv:[]}];
function crcTable(){var t=[],c,n,k;for(n=0;n<256;n++){c=n;for(k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t}
var CT=null;
function crc32(u){if(!CT)CT=crcTable();var c=0xFFFFFFFF;for(var i=0;i<u.length;i++)c=CT[(c^u[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}
function utf8(s){return new TextEncoder().encode(s)}
function makeZip(files){
  var parts=[],cd=[],off=0;
  function u16(n){return[n&255,(n>>8)&255]}function u32(n){return[n&255,(n>>8)&255,(n>>16)&255,(n>>>24)&255]}
  files.forEach(function(f){
    var nm=utf8(f.name),d=f.data,crc=crc32(d);
    var h=new Uint8Array([0x50,0x4b,3,4].concat(u16(20),u16(0x0800),u16(0),u16(0),u16(0x21),u32(crc),u32(d.length),u32(d.length),u16(nm.length),u16(0)));
    parts.push(h,nm,d);
    cd.push(new Uint8Array([0x50,0x4b,1,2].concat(u16(20),u16(20),u16(0x0800),u16(0),u16(0),u16(0x21),u32(crc),u32(d.length),u32(d.length),u16(nm.length),u16(0),u16(0),u16(0),u16(0),u32(0),u32(off))),nm);
    off+=h.length+nm.length+d.length;
  });
  var cs=0;cd.forEach(function(x){cs+=x.length});
  var end=new Uint8Array([0x50,0x4b,5,6].concat(u16(0),u16(0),u16(files.length),u16(files.length),u32(cs),u32(off),u16(0)));
  return new Blob(parts.concat(cd,[end]),{type:"application/zip"});
}
function genSite(d,preview){
  var phone=d.phone,sh=showPhone(phone),name=esc(d.name),kind=KINDS[d.kind]||KINDS[5];
  var msg=encodeURIComponent("السلام عليكم، عايز أستفسر عن خدماتكم").replace(/%20/g,"+");
  var wa="https://wa.me/"+phone+"?text="+msg;
  var cards=d.services.map(function(s){return '<div class="card"><div class="ic"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#e5a93d" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/></svg></div><h3>'+esc(s)+'</h3></div>'}).join("");
  var gal="";
  if(d.photos.length){gal='<section id="works"><div class="wrap"><h2>أعمالنا</h2><p class="lead">صور حقيقية من شغلنا</p><div class="gal">'+d.photos.map(function(p,i){var src=preview?p.url:"images/photo"+(i+1)+".jpg";return '<a href="'+src+'" target="_blank"><img src="'+src+'" alt="'+name+' - عمل '+(i+1)+'" loading="lazy"></a>'}).join("")+'</div></div></section>'}
  var tag=esc(d.tag||kind.tag),place=d.place?esc(d.place):"";
  var why=[["معاينة","استفسر الأول من غير أي التزام"],["ميعاد","التزام بالمواعيد المتفق عليها"],["جودة","شغل نضيف ومتابعة لحد الرضا"],["سعر عادل","سعر واضح من الأول"]].map(function(w){return '<div><b>'+w[0]+'</b><span>'+w[1]+'</span></div>'}).join("");
  var waSvg='<svg viewBox="0 0 24 24"><path d="'+AKS_WA+'"/></svg>';
  return '<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<title>'+name+'</title>\n<meta name="description" content="'+name+' - '+tag+'">\n<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap" rel="stylesheet">\n<style>\n'+AKS_CSS+'\n.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}.gal a{display:block;border-radius:14px;overflow:hidden;border:1px solid rgba(229,169,61,.25);aspect-ratio:4/5;background:#1a1a1a}.gal img{width:100%;height:100%;object-fit:cover;display:block}\n</style>\n</head>\n<body>\n<header><div class="wrap">'+(place?'<div class="badge">'+place+'</div>':'')+'<h1>'+name+'</h1><p class="sub">'+tag+'</p><div class="cta"><a class="btn btn-wa" href="'+wa+'">كلمنا واتساب</a><a class="btn btn-tel" href="tel:+'+phone+'">'+sh+'</a></div></div></header>\n'+(cards?'<section id="services"><div class="wrap"><h2>خدماتنا</h2><p class="lead">كل اللي محتاجه في مكان واحد</p><div class="grid">'+cards+'</div></div></section>\n':'')+gal+'\n<section><div class="wrap"><h2>ليه تختارنا؟</h2><div class="why">'+why+'</div></div></section>\n<section><div class="wrap"><div class="strip"><h2>جاهز تبدأ؟</h2><p>ابعتلنا رسالة واتساب أو اتصل بينا وهنرد عليك في أقرب وقت.</p><a class="phone-big" href="tel:+'+phone+'">'+sh+'</a><div style="margin-top:20px"><a class="btn btn-wa" href="'+wa+'">كلمنا واتساب</a></div></div></div></section>\n<footer>'+name+' · '+sh+'</footer>\n<a class="wa-float" href="'+wa+'" aria-label="واتساب">'+waSvg+'</a>\n</body>\n</html>\n';
}
function compress(file){return new Promise(function(res,rej){
  var url=URL.createObjectURL(file),im=new Image();
  im.onload=function(){var m=1000,w=im.naturalWidth,h=im.naturalHeight,r=Math.min(1,m/Math.max(w,h));w=Math.round(w*r);h=Math.round(h*r);var c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(im,0,0,w,h);URL.revokeObjectURL(url);
    c.toBlob(function(b){if(!b)return rej();var fr=new FileReader();fr.onload=function(){b.arrayBuffer().then(function(ab){res({url:fr.result,data:new Uint8Array(ab)})})};fr.readAsDataURL(b)},"image/jpeg",0.78)};
  im.onerror=function(){URL.revokeObjectURL(url);rej()};im.src=url})}

/* ===== نشر الموقع على GitHub بتاع المستخدم (device flow) ===== */
var GH_API="https://api.github.com",PX="https://alkabeer.pages.dev/api/gh/";
function b64(u8){var s="",i,n=u8.length;for(i=0;i<n;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s)}
function slug(s){var x=String(s||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");if(x.length<3)x="my-site";return x.slice(0,30)}
function rnd(){return Math.random().toString(36).slice(2,6)}
function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
window.akSitePublish=function(c){
  var token=null,login="",repo="",stop=false,S=c.S;
  function btn(label,href,fn){var a=document.createElement("a");a.textContent=label;a.href=href||"#";if(href){a.target="_blank";a.rel="noopener"}a.style.cssText="display:inline-block;margin:6px 0 0 8px;padding:9px 16px;border-radius:999px;background:#b55224;color:#fff;text-decoration:none;font-size:14px;cursor:pointer";if(fn)a.onclick=function(e){if(!href)e.preventDefault();fn(a)};return a}
  function fail(){token=null;stop=true;c.say("مقدرتش أكمل النشر دلوقتي. 🙏 مفيش حاجة اتبوّظت ولا اتنشرت غلط.\n1) نزّل الموقع كملف\n2) جرّب تاني");c.setOpts([["1","1) نزّل الملف"],["2","2) جرّب تاني"]]);c.wait(function(t){if(t==="1"){c.download();return}if(t==="2"){window.akSitePublish(c);return}})}
  function api(method,path,body){
    return fetch(GH_API+path,{method:method,headers:{"Authorization":"Bearer "+token,"Accept":"application/vnd.github+json","Content-Type":"application/json"},body:body?JSON.stringify(body):undefined}).then(function(r){return r.text().then(function(t){var j={};try{j=JSON.parse(t)}catch(e){}return{s:r.status,j:j}})})
  }
  function step1(){
    c.say("هنعمل رابط للموقع على حسابك إنت في GitHub (مجاني). الموقع بيتحط عندك إنت، مش عندنا، وإنت اللي بتتحكم فيه.\n\nعندك حساب GitHub؟\n1) أيوه عندي\n2) لأ، أعمل واحد");
    c.setOpts([["1","1) أيوه عندي"],["2","2) لأ، أعمل واحد"]]);
    c.wait(function(t){if(t==="1")return device();if(t==="2")return signup();c.say("اختار 1 أو 2.")})
  }
  function signup(){
    var n=document.createElement("div");n.appendChild(document.createTextNode("تمام، عمل الحساب سهل ومجاني (دقيقتين):\n1) افتح صفحة التسجيل من الزرار\n2) اكتب إيميلك وباسورد من اختيارك وخلّي اسم المستخدم أي اسم يعجبك\n3) GitHub هيبعتلك كود على الإيميل، اكتبه عندهم\n4) ارجع هنا واضغط \"عملت الحساب\"\n\nمهم: الإيميل والباسورد بتكتبهم في موقع GitHub بس، ماتكتبهمش هنا أبدًا."));n.appendChild(document.createElement("br"));n.appendChild(btn("افتح صفحة التسجيل","https://github.com/signup"));n.style.whiteSpace="pre-wrap";c.node(n);
    c.setOpts([["1","عملت الحساب"],["2","رجوع"]]);
    c.wait(function(t){if(t==="1")return device();if(t==="2")return c.back();c.say("اختار من الأزرار اللي تحت.")})
  }
  function device(){
    c.say("ثواني وأجهزلك كود الربط...");c.setOpts([]);
    fetch(PX+"code",{method:"POST"}).then(function(r){return r.json()}).then(function(d){
      if(!d||!d.user_code||!d.device_code)throw 0;
      var n=document.createElement("div");n.style.whiteSpace="pre-wrap";n.appendChild(document.createTextNode("خطوة الربط (بتاخد نص دقيقة):\n1) اضغط \"افتح GitHub\"\n2) سجّل دخول لو طلب منك، واكتب الكود ده:\n"));
      var code=document.createElement("div");code.textContent=d.user_code;code.style.cssText="direction:ltr;font-size:30px;font-weight:800;letter-spacing:3px;margin:8px 0;text-align:center";n.appendChild(code);
      n.appendChild(document.createTextNode("3) اضغط Authorize وارجع هنا، وأنا هكمّل لوحدي.\n"));n.appendChild(btn("افتح GitHub",d.verification_uri||"https://github.com/login/device"));n.appendChild(btn("نسخ الكود","",function(a){try{navigator.clipboard.writeText(d.user_code);a.textContent="اتنسخ ✓"}catch(e){}}));c.node(n);
      c.setOpts([["x","إلغاء"]]);c.wait(function(t){if(t==="x"){stop=true;token=null;c.say("تمام، لغيت. تقدر تنزّل الموقع كملف.");c.setOpts([["1","1) نزّل الملف"]]);S.step="out"}});
      poll(d.device_code,(d.interval||5)*1000,Date.now()+(d.expires_in||900)*1000)
    }).catch(function(){fail()})
  }
  function poll(dc,iv,end){
    if(stop)return;
    if(Date.now()>end){c.say("الكود انتهت صلاحيته. هجيبلك كود جديد.");return device()}
    sleep(iv).then(function(){if(stop)return;return fetch(PX+"token",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({device_code:dc})}).then(function(r){return r.json()}).then(function(j){
      if(stop)return;
      if(j&&j.access_token){token=j.access_token;return who()}
      var e=j&&j.error;
      if(e==="authorization_pending")return poll(dc,iv,end);
      if(e==="slow_down")return poll(dc,iv+5000,end);
      if(e==="expired_token"){c.say("الكود انتهت صلاحيته. هجيبلك كود جديد.");return device()}
      if(e==="access_denied"){stop=true;c.say("واضح إنك رفضت الربط، ومفيش مشكلة. مفيش حاجة اتعملت.\n1) نزّل الموقع كملف");c.setOpts([["1","1) نزّل الملف"]]);S.step="out";return}
      fail()
    })}).catch(function(){if(!stop)poll(dc,iv,end)})
  }
  function who(){
    api("GET","/user").then(function(r){
      if(r.s!==200||!r.j.login)throw 0;login=r.j.login;
      repo=slug(S.name)+"-"+rnd();
      c.say("اتربطنا بحساب GitHub: @"+login+" ✅\n\nجاهز أنشر؟ هعمل مستودع عام (public) اسمه \""+repo+"\" على حسابك وأفعّل عليه GitHub Pages، وأحط فيه الصفحة"+(S.photos.length?" والصور":"")+" وبس.\n\n1) انشر دلوقتي\n2) لأ، مش دلوقتي");
      c.setOpts([["1","1) انشر دلوقتي"],["2","2) لأ"]]);
      c.wait(function(t){if(t==="1")return publish();if(t==="2"){token=null;stop=true;c.say("تمام، مفيش حاجة اتنشرت وفكّيت الربط.\n1) نزّل الملف");c.setOpts([["1","1) نزّل الملف"]]);S.step="out";return}c.say("اختار 1 أو 2.")})
    }).catch(function(){fail()})
  }
  function publish(){
    c.setOpts([]);c.say("بنشر... ممكن ياخد حوالي دقيقة. 🚀");
    var files=c.makeFiles();
    api("POST","/user/repos",{name:repo,description:"Site made with AlKabeer AI",homepage:"",private:false,auto_init:true,has_issues:false,has_wiki:false}).then(function(r){
      if(r.s===422){repo=repo+"-"+rnd();return api("POST","/user/repos",{name:repo,private:false,auto_init:true,has_issues:false,has_wiki:false})}return r
    }).then(function(r){
      if(r.s!==201)throw 0;
      var p=Promise.resolve();
      files.forEach(function(f){p=p.then(function(){return api("PUT","/repos/"+login+"/"+repo+"/contents/"+f.path,{message:"Add "+f.path,content:b64(f.data)}).then(function(x){if(x.s!==201&&x.s!==200)throw 0})})});
      return p
    }).then(function(){return api("POST","/repos/"+login+"/"+repo+"/pages",{source:{branch:"main",path:"/"}})}).then(function(r){
      if(r.s!==201&&r.s!==409)throw 0;
      var url="https://"+login.toLowerCase()+".github.io/"+repo+"/";
      return waitLive(url,0)
    }).then(function(url){
      token=null;stop=true;
      var n=document.createElement("div");n.style.whiteSpace="pre-wrap";n.appendChild(document.createTextNode("الموقع اتنشر على حسابك! 🎉\n"));n.appendChild(btn("افتح موقعك",url));n.appendChild(document.createElement("br"));var u=document.createElement("div");u.textContent=url;u.style.cssText="direction:ltr;margin-top:8px;font-size:14px;word-break:break-all";n.appendChild(u);n.appendChild(document.createTextNode("\nلو الرابط لسه بيظهر صفحة غلط، استنى دقيقة وحدّث، GitHub بياخد وقت يجهّزه.\nالموقع والمستودع على حسابك إنت وتقدر تعدّل أو تمسح منه أي وقت. أنا فكّيت الربط ومعيش أي صلاحية دلوقتي."));c.node(n);
      c.setOpts([["1","1) أعمل تعديل وأنشره تاني"],["2","2) خلصت"]]);S.step="pub";
      c.wait(function(t){if(t==="1"){S.step="review";c.back("review");return}if(t==="2"){c.say("تمام يا كبير، مبروك على موقعك! 💪");c.setOpts([])}})
    }).catch(function(){fail()})
  }
  function waitLive(url,i){
    return sleep(i===0?4000:6000).then(function(){return api("GET","/repos/"+login+"/"+repo+"/pages")}).then(function(r){
      var st=r.j&&r.j.status;
      if(r.s===200&&r.j.html_url)url=r.j.html_url;
      if((st==="built")||i>=12)return url;
      return waitLive(url,i+1)
    })
  }
  step1();
};

var S=null,root=null,box=null,optsEl=null,inp=null,sendB=null,attB=null,fileIn=null;
function fresh(){return{step:"start",name:"",kind:5,phone:"",services:[],photos:[],tag:"",place:"",edit:null}}
function css(){if(document.getElementById("aks-css"))return;var s=document.createElement("style");s.id="aks-css";s.textContent="#aks{position:fixed;inset:0;z-index:99995;display:none;flex-direction:column;direction:rtl;background:#f6efe2;color:#231810;font-family:inherit}#aks.on{display:flex}html.dark #aks{background:#09090b;color:#f5ede0}#aks .h{display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid rgba(128,110,90,.25);font-weight:700;font-size:16px}#aks .h b{flex:1}#aks .x{border:0;background:rgba(128,110,90,.18);color:inherit;width:36px;height:36px;border-radius:50%;font-size:20px;cursor:pointer}#aks .m{flex:1;overflow-y:auto;padding:16px max(14px,calc((100vw - 640px)/2));display:flex;flex-direction:column;gap:10px}#aks .b{max-width:88%;padding:10px 14px;border-radius:18px;line-height:1.9;font-size:15px;white-space:pre-wrap;word-break:break-word}#aks .b.k{align-self:flex-start;background:#efe5d3;border-bottom-right-radius:6px}html.dark #aks .b.k{background:#1f1e1c}#aks .b.u{align-self:flex-end;background:#b55224;color:#fff;border-bottom-left-radius:6px}#aks .pv{align-self:stretch;max-width:100%;padding:0;background:transparent}#aks iframe{width:100%;height:440px;border:1px solid rgba(128,110,90,.35);border-radius:16px;background:#171310}#aks .o{display:flex;flex-wrap:wrap;gap:8px;padding:8px max(14px,calc((100vw - 640px)/2)) 0}#aks .o button{border:1px solid rgba(181,82,36,.5);background:transparent;color:inherit;border-radius:999px;padding:8px 16px;font:inherit;font-size:14px;cursor:pointer}#aks .o button:active{background:rgba(181,82,36,.18)}#aks .f{display:flex;gap:8px;align-items:center;padding:10px max(14px,calc((100vw - 640px)/2)) 14px}#aks .f input[type=text]{flex:1;min-width:0;border:1px solid rgba(128,110,90,.4);background:rgba(255,255,255,.6);color:inherit;border-radius:999px;padding:11px 16px;font:inherit;font-size:15px;outline:0}html.dark #aks .f input[type=text]{background:#1f1e1c}#aks .f button{border:0;border-radius:50%;width:42px;height:42px;background:#b55224;color:#fff;font-size:18px;cursor:pointer;flex:0 0 42px}#aks .f button.at{background:rgba(128,110,90,.25);color:inherit;display:none}#aks .th{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}#aks .th img{width:54px;height:54px;object-fit:cover;border-radius:10px}";document.head.appendChild(s)}
function build(){
  if(root)return;css();
  root=document.createElement("div");root.id="aks";
  root.innerHTML='<div class="h"><button class="x" type="button" aria-label="إغلاق">×</button><b>اعمل موقع لشغلك</b></div><div class="m"></div><div class="o"></div><div class="f"><button type="button" class="at" aria-label="إضافة صور">+</button><input type="text" placeholder="اكتب هنا..." autocomplete="off"><button type="button" class="sd" aria-label="إرسال">&#10148;</button><input type="file" accept="image/*" multiple style="display:none"></div>';
  document.body.appendChild(root);
  box=root.querySelector(".m");optsEl=root.querySelector(".o");inp=root.querySelector("input[type=text]");sendB=root.querySelector(".sd");attB=root.querySelector(".at");fileIn=root.querySelector("input[type=file]");
  root.querySelector(".x").onclick=close;
  sendB.onclick=function(){var v=inp.value.trim();if(!v)return;inp.value="";user(v)};
  inp.addEventListener("keydown",function(e){if(e.key==="Enter"&&!e.isComposing){e.preventDefault();sendB.click()}});
  attB.onclick=function(){fileIn.click()};
  fileIn.onchange=function(){var fs=[].slice.call(fileIn.files||[]);fileIn.value="";if(fs.length)addPhotos(fs)};
}
function bub(cls,txt){var d=document.createElement("div");d.className="b "+cls;d.textContent=txt;box.appendChild(d);box.scrollTop=box.scrollHeight;return d}
function say(t){return bub("k",t)}
function setOpts(list){optsEl.innerHTML="";(list||[]).forEach(function(o){var b=document.createElement("button");b.type="button";b.textContent=o[1];b.onclick=function(){user(o[0],o[1])};optsEl.appendChild(b)})}
function open(){build();S=fresh();box.innerHTML="";root.classList.add("on");S.step="name";say("أهلاً يا كبير! 👋 هعملك موقع لشغلك في دقيقتين، وإنت بس تجاوب على كام سؤال بسيط.\n\nأول حاجة: اسم شغلك أو اسمك إيه؟ (مثلاً: ورشة أحمد للدهانات)");setOpts([]);attB.style.display="none";setTimeout(function(){inp.focus()},50)}
function close(){if(root)root.classList.remove("on")}
function askKind(){S.step="kind";say("شغلك في إيه؟ اختار رقم:\n"+KINDS.map(function(k,i){return(i+1)+") "+k.n}).join("\n"));setOpts(KINDS.map(function(k,i){return[String(i+1),(i+1)+") "+k.n]}))}
function askPhone(){S.step="phone";setOpts([]);say("تمام. رقم الواتساب اللي الناس هتكلمك عليه؟ (مثلاً 01012345678)")}
function askServices(){
  var k=KINDS[S.kind];
  if(k.sv.length){S.step="svc";say("دي الخدمات اللي أقترحها لشغلك:\n"+k.sv.map(function(s){return"• "+s}).join("\n")+"\n\nتحب إيه؟\n1) تمام، استخدمها\n2) هكتب خدماتي بنفسي");setOpts([["1","1) تمام، استخدمها"],["2","2) هكتب خدماتي"]])}
  else{S.step="svc2";setOpts([]);say("اكتب خدماتك وافصل بينها بفاصلة أو سطر جديد. (مثلاً: تصميم، طباعة، توصيل)")}
}
function askPhotos(){S.step="photos";say("عندك صور من شغلك؟ هتظهر في معرض \"أعمالنا\" وتخلي الموقع أقوى.\n1) أرفع صور\n2) كمّل من غير صور");setOpts([["1","1) أرفع صور"],["2","2) كمّل من غير صور"]])}
function addPhotos(fs){
  var left=8-S.photos.length;if(left<=0){say("وصلت للحد الأقصى (8 صور).");return}
  fs=fs.filter(function(f){return /^image\//.test(f.type)}).slice(0,left);
  if(!fs.length){say("الملفات دي مش صور. جرّب صور من المعرض.");return}
  say("بجهّز الصور... لحظة");var th=document.createElement("div");th.className="b k";var row=document.createElement("div");row.className="th";th.appendChild(row);
  var chain=Promise.resolve();
  fs.forEach(function(f){chain=chain.then(function(){return compress(f).then(function(p){S.photos.push(p);var im=document.createElement("img");im.src=p.url;row.appendChild(im)},function(){})})});
  chain.then(function(){box.appendChild(th);box.scrollTop=box.scrollHeight;if(S.step==="photos"||S.step==="photos2"){S.step="photos2";say("اتضافت "+S.photos.length+" صورة. تحب تزود تاني؟\n1) أضيف كمان\n2) كفاية، اعمل الموقع");setOpts([["1","1) أضيف كمان"],["2","2) كفاية، اعمل الموقع"]])}else{say("تمام، الصور اتضافت.");preview()}})
}
function preview(){
  S.step="review";var html=genSite(S,true);
  var d=document.createElement("div");d.className="b k pv";var f=document.createElement("iframe");f.setAttribute("sandbox","allow-popups allow-popups-to-escape-sandbox");f.srcdoc=html;f.title="معاينة الموقع";d.appendChild(f);
  say("الموقع جاهز! 🎉 دي معاينة حية، اسحب جواها وشوفه.");box.appendChild(d);box.scrollTop=box.scrollHeight;
  say("إيه رأيك؟\n1) حلو، كمّل\n2) عدّل الاسم\n3) عدّل الرقم\n4) عدّل الخدمات\n5) ضيف صور\n6) عدّل الجملة تحت الاسم");
  setOpts([["1","1) حلو، كمّل"],["2","2) الاسم"],["3","3) الرقم"],["4","4) الخدمات"],["5","5) صور"],["6","6) الجملة"]]);
}
function parseSv(t){return t.split(/[\n,،;؛]+/).map(function(x){return x.replace(/^[\s•\-\d\.\)]+/,"").trim()}).filter(Boolean).slice(0,12)}
function askOut(){
  S.step="out";say("نعمل إيه بالموقع؟\n1) أنزّله ملف على موبايلك\n2) أنشره على رابط تشاركه مع الناس");setOpts([["1","1) ملف أنزّله"],["2","2) رابط أشاركه"]]);
}
function download(){
  var html=genSite(S,false),blob,fn;
  if(S.photos.length){var files=[{name:"index.html",data:utf8(html)}];S.photos.forEach(function(p,i){files.push({name:"images/photo"+(i+1)+".jpg",data:p.data})});blob=makeZip(files);fn="my-site.zip"}
  else{blob=new Blob([html],{type:"text/html"});fn="index.html"}
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},4000);
  say("اتحمّل ✅ ("+fn+")"+(S.photos.length?"\nالملف مضغوط وفيه الصفحة ومجلد الصور. فُكّه وافتح index.html.":"\nافتحه في أي متصفح."));
  S.step="done";say("تحب تعمل حاجة تانية؟\n1) أعدّل في الموقع\n2) أنشره على رابط\n3) خلصت");setOpts([["1","1) أعدّل"],["2","2) رابط"],["3","3) خلصت"]]);
}
function link(){
  if(typeof window.akSitePublish==="function"){S.step="pub";window.akSitePublish({S:S,say:say,setOpts:setOpts,genSite:genSite,node:function(n){var d=document.createElement("div");d.className="b k";d.appendChild(n);box.appendChild(d);box.scrollTop=box.scrollHeight},back:function(w){if(w==="review"){S.edit=null;preview()}else askOut()},makeFiles:function(){var f=[{path:"index.html",data:utf8(genSite(S,false))}];S.photos.forEach(function(p,i){f.push({path:"images/photo"+(i+1)+".jpg",data:p.data})});return f},download:download,wait:function(h){S.pubHandler=h;S.step="pubin"}});return}
  say("النشر على رابط لسه بيتجهز. 🙏 دلوقتي نزّل الموقع كملف، وتقدر ترفعه على أي استضافة مجانية بعدين.\n1) نزّل الملف");setOpts([["1","1) نزّل الملف"]]);S.step="out";
}
function user(t,label){
  if(!S)return;t=digits(String(t)).length&&/^[0-9]+$/.test(digits(String(t)).trim())&&String(t).trim().length<3?digits(String(t)).trim():String(t).trim();
  bub("u",label||t);
  var n=t;
  switch(S.step){
  case"name":S.name=t.slice(0,60);return askKind();
  case"kind":var i=parseInt(n,10)-1;if(!(i>=0&&i<KINDS.length)){say("اختار رقم من 1 لـ "+KINDS.length+".");return}S.kind=i;return askPhone();
  case"phone":var p=normPhone(t);if(!p){say("الرقم شكله مش مظبوط. اكتبه بالشكل ده: 01012345678");return}S.phone=p;return askServices();
  case"svc":if(n==="1"){S.services=KINDS[S.kind].sv.slice();return askPhotos()}if(n==="2"){S.step="svc2";setOpts([]);say("اكتب خدماتك وافصل بينها بفاصلة أو سطر جديد.");return}say("اختار 1 أو 2.");return;
  case"svc2":S.services=parseSv(t);if(!S.services.length){say("اكتب خدمة واحدة على الأقل.");return}return askPhotos();
  case"photos":if(n==="1"){setOpts([]);attB.style.display="";say("اضغط علامة + تحت واختار الصور من موبايلك.");fileIn.click();return}if(n==="2"){return preview()}say("اختار 1 أو 2.");return;
  case"photos2":if(n==="1"){fileIn.click();return}if(n==="2"){attB.style.display="none";return preview()}say("اختار 1 أو 2.");return;
  case"review":
    if(n==="1"){attB.style.display="none";return askOut()}
    if(n==="2"){S.step="e_name";setOpts([]);say("اكتب الاسم الجديد:");return}
    if(n==="3"){S.step="e_phone";setOpts([]);say("اكتب الرقم الجديد:");return}
    if(n==="4"){S.step="e_svc";setOpts([]);say("اكتب الخدمات الجديدة (بفاصلة أو سطر جديد):");return}
    if(n==="5"){S.step="photos2";attB.style.display="";setOpts([]);fileIn.click();return}
    if(n==="6"){S.step="e_tag";setOpts([]);say("اكتب الجملة اللي تحت الاسم (مثلاً: شغل نضيف وتسليم في الميعاد):");return}
    say("اختار رقم من 1 لـ 6.");return;
  case"e_name":S.name=t.slice(0,60);return preview();
  case"e_phone":var q=normPhone(t);if(!q){say("الرقم شكله مش مظبوط. جرّب: 01012345678");return}S.phone=q;return preview();
  case"e_svc":var sv=parseSv(t);if(!sv.length){say("اكتب خدمة واحدة على الأقل.");return}S.services=sv;return preview();
  case"e_tag":S.tag=t.slice(0,90);return preview();
  case"out":if(n==="1")return download();if(n==="2")return link();say("اختار 1 أو 2.");return;
  case"done":if(n==="1")return preview();if(n==="2")return link();if(n==="3"){say("تمام يا كبير، بالتوفيق في شغلك! 💪");setOpts([]);return}say("اختار رقم من 1 لـ 3.");return;
  case"pubin":case"pub":if(S.pubHandler)return S.pubHandler(t);return;
  }
}
window.akSite={open:open,close:close,_state:function(){return S},_user:user};
/* intercept chat requests */
var RX=/(موقع|صفحة)[^\n]{0,25}(لشغل|لمحل|لنشاط|لشركت|لمطعم|لعياد|بتاعي|الخاص|انشر|أنشر|جيت ?هاب|github)|(انشر|أنشر)[^\n]{0,20}موقع/i;
function chatInput(){return document.querySelector('form input[placeholder*="اسأل"]')}
function trap(e){
  var i=chatInput();if(!i||e.target!==i)return;
  if(e.type==="keydown"&&(e.key!=="Enter"||e.isComposing||e.shiftKey))return;
  var v=i.value||"";if(!RX.test(v))return;
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  var d=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set;d.call(i,"");i.dispatchEvent(new Event("input",{bubbles:true}));open();
}
document.addEventListener("keydown",trap,true);
document.addEventListener("submit",function(e){var i=chatInput();if(i&&e.target.contains(i)&&RX.test(i.value||"")){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();var d=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set;d.call(i,"");i.dispatchEvent(new Event("input",{bubbles:true}));open()}},true);

})();
