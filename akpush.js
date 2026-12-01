(function(){'use strict';
const BASE='https://alkabeer-reminders.media-trendd.workers.dev',STORE='ak_push_device_v1';
let device=null;try{device=JSON.parse(localStorage.getItem(STORE)||'null')}catch{}
function el(tag,text){const n=document.createElement(tag);if(text)n.textContent=text;return n}
function status(p,s){p.querySelector('.akp-status').textContent=s}
async function request(path,method,data){const r=await fetch(BASE+path,{method:method||'GET',headers:{'Content-Type':'application/json',...(device?{Authorization:'Bearer '+device.token}:{})},body:data?JSON.stringify(data):undefined});const j=await r.json();if(!r.ok||!j.ok&&path!='/v1/key')throw Error(j.limit?'limit':j.reconnect?'reconnect':'network');return j}
function base64(s){return Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))}
function confirmIn(p,text,action){const old=p.querySelector('.akp-confirm');if(old)old.remove();const box=el('section');box.className='akp-confirm';box.append(el('p',text));const yes=el('button','أؤكد'),no=el('button','إلغاء');yes.onclick=async()=>{yes.disabled=true;try{await action();box.remove()}catch(e){status(p,e.message==='limit'?'عندك تذكيرات كتير، الغي واحد أو جرّب بكرة.':'ما اتأكدش الحفظ. راجع القائمة قبل ما تعيد المحاولة.');yes.disabled=false}};no.onclick=()=>box.remove();box.append(yes,no);p.append(box)}
async function setup(p){
 if(!('serviceWorker'in navigator)||!('PushManager'in window)||!('Notification'in window)){status(p,'الإشعارات مش متاحة هنا. على آيفون، ضيف الكبير للشاشة الرئيسية وافتحه منها.');return}
 confirmIn(p,'تفعّل إشعارات الجهاز ده؟ هيتحفظ عنوان الإشعارات على خادم الكبير. أي تذكير جديد هيحتاج تأكيد منك.',async()=>{
  const permission=await Notification.requestPermission();if(permission!=='granted'){status(p,'الإذن مش متاح. تقدر تفتحه من إعدادات الموقع في المتصفح.');return}
  const reg=await navigator.serviceWorker.register('push-sw.js',{scope:'./'});await navigator.serviceWorker.ready;
  const key=await request('/v1/key');let sub=await reg.pushManager.getSubscription();if(sub&&!device){await sub.unsubscribe();sub=null}
  sub=sub||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:base64(key.publicKey)});
  if(!device){const j=await request('/v1/devices','POST',{subscription:sub.toJSON()});device={id:j.id,token:j.token};localStorage.setItem(STORE,JSON.stringify(device))}
  status(p,'الإشعارات اتفعلت للجهاز ده.');await refresh(p);
 })
}
async function refresh(p){
 const list=p.querySelector('.akp-list');list.replaceChildren();if(!device){status(p,'فعّل إشعارات الجهاز الأول.');return}
 const j=await request('/v1/reminders');
 if(!j.reminders.length){list.append(el('p','لسه مفيش تذكيرات للجهاز ده.'));return}
 const names={pending:'محدد',sending:'جاري الإرسال',sent:'اترسل لخدمة الإشعارات',failed:'ما اتسلّمش',canceled:'اتلغى'};
 for(const r of j.reminders){const item=el('article');item.append(el('p',r.body),el('small',new Date(r.due_at*1000).toLocaleString('ar-EG')+' · '+(names[r.state]||r.state)));if(r.state==='pending'){const b=el('button','إلغاء التذكير');b.onclick=()=>confirmIn(p,'تلغي التذكير ده؟ '+r.body,async()=>{await request('/v1/reminders/'+r.id,'DELETE');await refresh(p)});item.append(b)}list.append(item)}
}
function open(){
 if(document.getElementById('ak-push-panel'))return;
 const p=el('section');p.id='ak-push-panel';p.dir='rtl';p.setAttribute('role','dialog');p.setAttribute('aria-modal','true');p.setAttribute('aria-label','تذكيرات الكبير');
 p.innerHTML='<style>#ak-push-panel{position:fixed;inset:0;z-index:99999;background:#12100d;color:#f5ede0;padding:22px max(18px,calc((100vw - 620px)/2));overflow:auto;font:16px system-ui}#ak-push-panel button{padding:10px 18px;margin:6px;border:1px solid #9b6038;border-radius:12px;background:#60351f;color:#fff;font:inherit}#ak-push-panel input,#ak-push-panel textarea{display:block;box-sizing:border-box;width:100%;margin:12px 0;padding:12px;background:#241c16;color:#fff;border:1px solid #6d5037;border-radius:10px;font:inherit}#ak-push-panel article,.akp-confirm{padding:14px;margin:12px 0;background:#241c16;border-radius:14px}#ak-push-panel small{color:#c7b7a5}</style>';
 const close=el('button','إغلاق');close.onclick=()=>p.remove();const title=el('h2','تذكيرات الكبير'),note=el('p','تذكيرات بإشعارات حتى لو الصفحة مقفولة. الوصول ممكن يتأخر حسب الشبكة والجهاز. ما تعتمدش عليها وحدها في مواعيد مهمة.');const st=el('p');st.className='akp-status';st.setAttribute('role','status');
 const enable=el('button','تفعيل إشعارات الجهاز');enable.onclick=()=>setup(p).catch(()=>status(p,'ما قدرناش نفعّلها دلوقتي. جرّب تاني من نفس الجهاز.'));
 const text=el('textarea');text.maxLength=300;text.placeholder='أفكرك بإيه؟';text.setAttribute('aria-label','نص التذكير');const date=el('input');date.type='datetime-local';date.setAttribute('aria-label','موعد التذكير');
 const add=el('button','راجع التذكير');let pendingId=null,pendingText=null,pendingDate=null;
 add.onclick=()=>{if(!device){status(p,'فعّل الإشعارات الأول.');return}const body=text.value.trim(),due=Math.floor(new Date(date.value).getTime()/1000),now=Math.floor(Date.now()/1000);if(!body||!Number.isFinite(due)||due<now+60||due>now+30*86400){status(p,'اكتب التذكير وحدد موعد بعد دقيقة ولحد 30 يوم.');return}if(body!==pendingText||due!==pendingDate){pendingId=crypto.randomUUID();pendingText=body;pendingDate=due}confirmIn(p,'أؤكد إرسال إشعار للجهاز ده: '+body+'، يوم '+new Date(due*1000).toLocaleString('ar-EG'),async()=>{const j=await request('/v1/reminders','POST',{id:pendingId,body,due_at:due,confirmed:true});status(p,'اتحفظ موعد التذكير.');text.value='';pendingId=null;await refresh(p)})};
 const list=el('div');list.className='akp-list';const reload=el('button','تحديث القائمة');reload.onclick=()=>refresh(p).catch(()=>status(p,'القائمة مش متاحة دلوقتي، جرّب تاني.'));
 const remove=el('button','إيقاف وحذف بيانات الجهاز');remove.onclick=()=>confirmIn(p,'تحذف بيانات إشعارات الجهاز وكل تذكيراته؟',async()=>{await request('/v1/device','DELETE');const reg=await navigator.serviceWorker.getRegistration();const sub=await reg?.pushManager.getSubscription();await sub?.unsubscribe();device=null;localStorage.removeItem(STORE);status(p,'اتوقفت واتحذفت بيانات الجهاز.');list.replaceChildren()});
 p.append(close,title,note,st,enable,text,date,add,reload,list,remove);document.body.append(p);refresh(p).catch(()=>status(p,'القائمة مش متاحة دلوقتي، جرّب تاني.'));
}
window.akPush={open};
})();
