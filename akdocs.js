(function(){'use strict';
/* ===== الكبير × ملفات جوجل: شيت ودوكس بحساب المستخدم، بتأكيد قبل كل كتابة ===== */
const CLIENT_ID='100362249502-2kop4hrraaafmm2u2e9olgvqq97p50so.apps.googleusercontent.com';
const SCOPES='https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/documents https://www.googleapis.com/auth/drive.file';
let token=null,tokenClient=null,gisReady=null;
function el(tag,text){const n=document.createElement(tag);if(text!=null)n.textContent=text;return n}
function status(p,s){const n=p.querySelector('.akd-status');if(n)n.textContent=s}
function loadGis(){
 if(gisReady)return gisReady;
 gisReady=new Promise((res,rej)=>{
  if(window.google&&google.accounts&&google.accounts.oauth2)return res();
  const s=el('script');s.src='https://accounts.google.com/gsi/client';s.onload=()=>res();s.onerror=()=>{gisReady=null;rej(new Error('gis'))};document.head.append(s);
 });
 return gisReady;
}
function getToken(interactive){
 return loadGis().then(()=>new Promise((res,rej)=>{
  if(token)return res(token);
  if(!tokenClient)tokenClient=google.accounts.oauth2.initTokenClient({client_id:CLIENT_ID,scope:SCOPES,callback:()=>{},error_callback:()=>{}});
  tokenClient.callback=r=>{if(r&&r.access_token){token=r.access_token;res(token)}else rej(new Error('denied'))};
  tokenClient.error_callback=e=>{rej(new Error(e&&(e.type==='access_denied'||e.type==='popup_closed')?'denied':'popup'))};
  try{tokenClient.requestAccessToken({prompt:interactive?'consent':''})}catch(_){rej(new Error('popup'))}
 }));
}
async function api(url,opts,retry){
 const t=await getToken(false);
 const r=await fetch(url,{...opts,headers:{Authorization:'Bearer '+t,'Content-Type':'application/json',...(opts&&opts.headers||{})}});
 if(r.status===401&&!retry){token=null;return api(url,opts,true)}
 const j=await r.json().catch(()=>({}));
 if(!r.ok){const msg=j&&j.error&&j.error.message||'';throw new Error(/insufficient|forbidden|permission/i.test(msg)?'scope':'api')}
 return j;
}
function confirmIn(p,text,action){
 const old=p.querySelector('.akd-confirm');if(old)old.remove();
 const box=el('section');box.className='akd-confirm';box.append(el('p',text));
 const yes=el('button','أؤكد'),no=el('button','إلغاء');
 yes.onclick=async()=>{yes.disabled=true;try{await action();box.remove()}catch(e){status(p,e.message==='scope'?'جوجل رفضت الصلاحية. افصل الحساب واربطه تاني ووافق على الصلاحيات.':e.message==='denied'?'الاتصال اتلغى قبل ما يكمل.':e.message==='popup'?'المتصفح منع نافذة جوجل. اسمح بالنوافذ المنبثقة للموقع وجرّب تاني.':'ما تمش العملية. راجع الاتصال وجرّب تاني.');yes.disabled=false}};
 no.onclick=()=>box.remove();box.append(yes,no);p.append(box);
}
async function refresh(p){
 const list=p.querySelector('.akd-list');list.replaceChildren();
 const j=await api("https://www.googleapis.com/drive/v3/files?q="+encodeURIComponent("mimeType='application/vnd.google-apps.spreadsheet' or mimeType='application/vnd.google-apps.document'")+"&fields=files(id,name,mimeType,modifiedTime)&orderBy=modifiedTime%20desc&pageSize=20");
 const files=j.files||[];
 if(!files.length){list.append(el('p','لسه مفيش ملفات اتعملت من الكبير.'));return}
 for(const f of files){
  const item=el('article');const isSheet=/spreadsheet/.test(f.mimeType);
  const link=el('a',(isSheet?'📈 ':'📄 ')+f.name);link.href=isSheet?'https://docs.google.com/spreadsheets/d/'+f.id:'https://docs.google.com/document/d/'+f.id;link.target='_blank';link.rel='noopener';
  item.append(link,el('small','آخر تعديل: '+new Date(f.modifiedTime).toLocaleString('ar-EG')));
  if(isSheet){
   const read=el('button','قراءة أول صفوف');
   read.onclick=async()=>{read.disabled=true;try{
    const meta=await api('https://sheets.googleapis.com/v4/spreadsheets/'+f.id+'?fields=sheets.properties.title');
    const tab=meta.sheets&&meta.sheets[0]&&meta.sheets[0].properties&&meta.sheets[0].properties.title||'Sheet1';
    const v=await api('https://sheets.googleapis.com/v4/spreadsheets/'+f.id+'/values/'+encodeURIComponent(tab)+'!A1:Z20');
    const rows=(v.values||[]).map(r=>r.join(' | ')).join('\n')||'(الشيت فاضي)';
    let out=item.querySelector('pre');if(!out){out=el('pre');item.append(out)}out.textContent=rows;
   }catch(e){status(p,'ماقدرتش أقرأ الشيت ده. جرّب تحديث القائمة.')}read.disabled=false};
   const add=el('button','إضافة صف');
   add.onclick=()=>{
    let form=item.querySelector('.akd-rowform');
    if(form){form.remove();return}
    form=el('div');form.className='akd-rowform';
    const inp=el('input');inp.placeholder='خلايا الصف مفصولة بـ ، مثال: يوم الاثنين، قهوة، 25';inp.setAttribute('aria-label','خلايا الصف الجديد');
    const go=el('button','راجع الصف');
    go.onclick=()=>{
     const cells=inp.value.split(/[،,]/).map(s=>s.trim());
     if(!cells.some(Boolean)){status(p,'اكتب خلايا الصف الأول.');return}
     confirmIn(p,'أضيف الصف ده لشيت «'+f.name+'»؟ — '+cells.join(' | '),async()=>{
      const meta=await api('https://sheets.googleapis.com/v4/spreadsheets/'+f.id+'?fields=sheets.properties.title');
      const tab=meta.sheets&&meta.sheets[0]&&meta.sheets[0].properties&&meta.sheets[0].properties.title||'Sheet1';
      await api('https://sheets.googleapis.com/v4/spreadsheets/'+f.id+'/values/'+encodeURIComponent(tab)+'!A1:append?valueInputOption=USER_ENTERED',{method:'POST',body:JSON.stringify({values:[cells]})});
      status(p,'اتحفظ الصف في «'+f.name+'».');form.remove();
     });
    };
    form.append(inp,go);item.append(form);
   };
   item.append(read,add);
  }
  list.append(item);
 }
}
async function connect(p,interactive){
 try{
  await getToken(interactive);
  p.querySelector('.akd-off').style.display='none';p.querySelector('.akd-on').style.display='block';
  status(p,'الحساب اتربط. أي إنشاء أو تعديل هيسألك الأول.');
  await refresh(p);
 }catch(e){
  status(p,e&&e.message==='denied'?'الاتصال بجوجل ما كملش. لو ظهرت صفحة الموافقة، اختار حسابك ووافق على الصلاحيات.':e&&e.message==='popup'?'المتصفح منع نافذة جوجل. اسمح بالنوافذ المنبثقة للموقع وجرّب تاني.':'ما قدرناش نوصل لجوجل دلوقتي. جرّب تاني.');
 }
}
function open(){
 if(document.getElementById('ak-docs-panel'))return;
 const p=el('section');p.id='ak-docs-panel';p.dir='rtl';p.setAttribute('role','dialog');p.setAttribute('aria-modal','true');p.setAttribute('aria-label','ملفات جوجل');
 p.innerHTML='<style>#ak-docs-panel{position:fixed;inset:0;z-index:99999;background:#12100d;color:#f5ede0;padding:22px max(18px,calc((100vw - 620px)/2));overflow:auto;font:16px system-ui}#ak-docs-panel button{padding:10px 18px;margin:6px;border:1px solid #9b6038;border-radius:12px;background:#60351f;color:#fff;font:inherit}#ak-docs-panel input{display:block;box-sizing:border-box;width:100%;margin:12px 0;padding:12px;background:#241c16;color:#fff;border:1px solid #6d5037;border-radius:10px;font:inherit}#ak-docs-panel article,.akd-confirm{padding:14px;margin:12px 0;background:#241c16;border-radius:14px}#ak-docs-panel small{color:#c7b7a5;display:block;margin-top:4px}#ak-docs-panel a{color:#e8b96f}#ak-docs-panel pre{white-space:pre-wrap;background:#12100d;padding:10px;border-radius:10px;max-height:220px;overflow:auto}#ak-docs-panel .akd-on{display:none}#ak-docs-panel h3{margin:18px 0 4px}</style>';
 const close=el('button','إغلاق');close.onclick=()=>p.remove();
 const title=el('h2','ملفات جوجل 📊');
 const note=el('p','الربط بحساب جوجل بتاعك، والملفات بتتحفظ عندك في جوجل درايف. مفيش إنشاء ولا تعديل بيتم غير بعد ما تدوس «أؤكد». الربط متاح دلوقتي لصاحب التطبيق بس لحد ما جوجل تراجعه.');
 const st=el('p');st.className='akd-status';st.setAttribute('role','status');
 const off=el('div');off.className='akd-off';
 const connectBtn=el('button','ربط حساب جوجل');
 connectBtn.onclick=()=>{status(p,'هتفتح نافذة جوجل تختار منها الحساب وتوافق على الصلاحيات…');connect(p,true)};
 off.append(connectBtn);
 const on=el('div');on.className='akd-on';
 const hSheet=el('h3','شيت جديد');
 const sheetTitle=el('input');sheetTitle.placeholder='اسم الشيت، مثال: مصاريف الأسبوع';sheetTitle.setAttribute('aria-label','اسم الشيت الجديد');
 const mkSheet=el('button','إنشاء شيت 📈');
 mkSheet.onclick=()=>{const t=sheetTitle.value.trim();if(!t){status(p,'اكتب اسم الشيت الأول.');return}confirmIn(p,'أنشئ شيت جوجل جديد باسم «'+t+'» في حسابك؟',async()=>{const j=await api('https://sheets.googleapis.com/v4/spreadsheets',{method:'POST',body:JSON.stringify({properties:{title:t}})});status(p,'اتعمل الشيت. هتلاقيه في القائمة تحت.');sheetTitle.value='';await refresh(p)})};
 const hDoc=el('h3','مستند جوجل دوكس جديد');
 const docTitle=el('input');docTitle.placeholder='اسم المستند، مثال: أفكار المحتوى';docTitle.setAttribute('aria-label','اسم المستند الجديد');
 const mkDoc=el('button','إنشاء مستند 📄');
 mkDoc.onclick=()=>{const t=docTitle.value.trim();if(!t){status(p,'اكتب اسم المستند الأول.');return}confirmIn(p,'أنشئ مستند جوجل دوكس جديد باسم «'+t+'» في حسابك؟',async()=>{await api('https://docs.googleapis.com/v1/documents',{method:'POST',body:JSON.stringify({title:t})});status(p,'اتعمل المستند. هتلاقيه في القائمة تحت.');docTitle.value='';await refresh(p)})};
 const hList=el('h3','ملفاتك اللي اتعملت من الكبير');
 const reload=el('button','تحديث القائمة');reload.onclick=()=>refresh(p).catch(()=>status(p,'القائمة مش متاحة دلوقتي. لو الربط فصل، اضغط «فصل الحساب» واربطه تاني.'));
 const list=el('div');list.className='akd-list';
 const disc=el('button','فصل حساب جوجل');
 disc.onclick=()=>confirmIn(p,'تفصل حساب جوجل من الكبير؟ ملفاتك هتفضل موجودة في حسابك، بس الكبير مش هيعرف يوصلها لحد ما تربط تاني.',async()=>{try{if(token&&window.google)google.accounts.oauth2.revoke(token,()=>{})}catch(_){ }token=null;on.style.display='none';off.style.display='block';status(p,'اتفصل الحساب. تقدر تربطه في أي وقت.')});
 on.append(hSheet,sheetTitle,mkSheet,hDoc,docTitle,mkDoc,hList,reload,list,disc);
 p.append(close,title,note,st,off,on);document.body.append(p);
 if(token){off.style.display='none';on.style.display='block';refresh(p).catch(()=>status(p,'القائمة مش متاحة دلوقتي.'))}
}
window.akDocs={open};
})();
