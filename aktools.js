
(function(){
"use strict";
/* ===== أدوات الكبير: PDF + تحميل المشاريع + تذكيرات ===== */
function isEn(){try{return localStorage.getItem('alkabeer_lang')==='en'}catch(e){return false}}
function T(ar,en){return isEn()?en:ar}

/* ---------- PDF writer (canvas-rendered pages, Arabic-safe) ---------- */
function stripMd(s){
  return String(s||'')
    .replace(/<img[^>]*>/g,'')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g,'$1')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g,'$1 ($2)')
    .replace(/```[\s\S]*?```/g,function(m){return m.replace(/```[a-z]*\n?/gi,'')})
    .replace(/\*\*([^*]+)\*\*/g,'$1')
    .replace(/\*([^*]+)\*/g,'$1')
    .replace(/^#{1,6}\s*/gm,'')
    .replace(/^>\s?/gm,'')
    .replace(/`([^`]+)`/g,'$1');
}
function wrapLines(ctx,text,maxW){
  var out=[],paras=String(text).split('\n');
  for(var p=0;p<paras.length;p++){
    var words=paras[p].split(/\s+/).filter(Boolean);
    if(!words.length){out.push('');continue}
    var line='';
    for(var w=0;w<words.length;w++){
      var t=line?line+' '+words[w]:words[w];
      if(ctx.measureText(t).width>maxW&&line){out.push(line);line=words[w]}
      else line=t;
    }
    if(line)out.push(line);
  }
  return out;
}
function pdfEscape(s){return s.replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)')}
function buildPdf(title,text){
  var PW=1240,PH=1754,PAD=90,lineH=46,headerH=170,footerH=80;
  var meas=document.createElement('canvas').getContext('2d');
  meas.font='28px system-ui, sans-serif';
  var lines=wrapLines(meas,stripMd(text),PW-2*PAD);
  var perPage=Math.floor((PH-headerH-footerH-PAD)/lineH);
  var pages=[];
  for(var i=0;i<lines.length;i+=perPage)pages.push(lines.slice(i,i+perPage));
  if(!pages.length)pages=[['']];
  var jpgs=[];
  for(var pg=0;pg<pages.length;pg++){
    var c=document.createElement('canvas');c.width=PW;c.height=PH;
    var x=c.getContext('2d');
    x.fillStyle='#fffdf8';x.fillRect(0,0,PW,PH);
    x.fillStyle='#1b0b03';x.direction='rtl';x.textAlign='right';x.textBaseline='top';
    x.font='700 40px system-ui, sans-serif';
    x.fillText(title||'AlKabeer AI',PW-PAD,70,PW-2*PAD);
    x.strokeStyle='#c2871e';x.lineWidth=3;
    x.beginPath();x.moveTo(PAD,140);x.lineTo(PW-PAD,140);x.stroke();
    x.font='28px system-ui, sans-serif';x.fillStyle='#231810';
    for(var li=0;li<pages[pg].length;li++){
      x.fillText(pages[pg][li],PW-PAD,headerH+li*lineH,PW-2*PAD);
    }
    x.font='22px system-ui, sans-serif';x.fillStyle='#8c7a69';x.textAlign='center';x.direction='ltr';
    x.fillText('AlKabeer AI · '+(pg+1)+' / '+pages.length,PW/2,PH-footerH+25);
    jpgs.push(c.toDataURL('image/jpeg',0.92).split(',')[1]);
  }
  /* assemble minimal PDF */
  var objs=[],kids=[];
  objs.push('<< /Type /Catalog /Pages 2 0 R >>');
  var pagesObjIndex=2,firstPageObj=3,objCount=pages.length*3;
  var kidsStr='';
  for(var q=0;q<pages.length;q++)kidsStr+=(firstPageObj+q*3)+' 0 R ';
  objs.push('<< /Type /Pages /Kids ['+kidsStr.trim()+'] /Count '+pages.length+' >>');
  function b64ToBytes(b){var s=atob(b),a=new Uint8Array(s.length);for(var i2=0;i2<s.length;i2++)a[i2]=s.charCodeAt(i2);return a}
  for(var p2=0;p2<pages.length;p2++){
    var po=firstPageObj+p2*3,io=po+1,co=po+2;
    objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im'+p2+' '+io+' 0 R >> /ProcSet [/PDF /ImageC] >> /Contents '+co+' 0 R >>');
    var img=b64ToBytes(jpgs[p2]);
    objs.push({bin:img,head:'<< /Type /XObject /Subtype /Image /Width '+PW+' /Height '+PH+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+img.length+' >>\nstream\n',tail:'\nendstream'});
    var content='q\n595 0 0 842 0 0 cm\n/Im'+p2+' Do\nQ\n';
    objs.push('<< /Length '+content.length+' >>\nstream\n'+content+'\nendstream');
  }
  var parts=[],offsets=[],pos=0;
  function pushBytes(a){parts.push(a);pos+=a.length}
  var enc=function(s){var a=new Uint8Array(s.length);for(var i3=0;i3<s.length;i3++)a[i3]=s.charCodeAt(i3);return a};
  pushBytes(enc('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n'));
  for(var o=0;o<objs.length;o++){
    offsets.push(pos);
    pushBytes(enc((o+1)+' 0 obj\n'));
    if(typeof objs[o]==='string')pushBytes(enc(objs[o]+'\n'));
    else{pushBytes(enc(objs[o].head));pushBytes(objs[o].bin);pushBytes(enc(objs[o].tail+'\n'))}
    pushBytes(enc('endobj\n'));
  }
  var xref=pos;
  var xr='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n';
  for(var xo=0;xo<offsets.length;xo++)xr+=('0000000000'+offsets[xo]).slice(-10)+' 00000 n \n';
  pushBytes(enc(xr));
  pushBytes(enc('trailer\n<< /Size '+(objs.length+1)+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF'));
  return new Blob(parts,{type:'application/pdf'});
}
function dl(blob,name){
  var u=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(u)},5000);
}
function msgText(btn){
  var host=btn.parentElement;
  for(var i=0;i<10&&host;i++){
    var d=host.querySelector('div.whitespace-pre-wrap');
    if(d){
      var t=(d.innerText||'').split('\n').filter(function(l){
        return l.trim()&&!/ينتج عنه أخطاء|هو نموذج ذكاء اصطناعي/.test(l);
      }).join('\n').trim();
      if(t.length>0)return t;
    }
    host=host.parentElement;
  }
  return '';
}
function msgToPdf(btn){
  var text=msgText(btn);
  if(!text)return;
  var blob=buildPdf('AlKabeer AI',text);
  dl(blob,'AlKabeer_'+Date.now()+'.pdf');
}

/* ---------- Word / Excel export (real OOXML, stored zip) ---------- */
var _crcT=null;
function crc32(bytes){
  if(!_crcT){_crcT=[];for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;_crcT[n]=c>>>0}}
  var c=0xFFFFFFFF;
  for(var i=0;i<bytes.length;i++)c=_crcT[(c^bytes[i])&255]^(c>>>8);
  return (c^0xFFFFFFFF)>>>0;
}
function buildZip(files){
  var chunks=[],central=[],off=0;
  function u16(v){return [v&255,(v>>8)&255]}
  function u32(v){return [v&255,(v>>8)&255,(v>>16)&255,(v>>>24)&255]}
  var enc=new TextEncoder();
  files.forEach(function(f){
    var name=enc.encode(f.name),data=(typeof f.data==='string')?enc.encode(f.data):f.data;
    var crc=crc32(data),sz=data.length;
    var lh=[80,75,3,4].concat(u16(20),u16(0),u16(0),u16(0),u16(0),u32(crc),u32(sz),u32(sz),u16(name.length),u16(0));
    chunks.push(new Uint8Array(lh),name,data);
    var ch=[80,75,1,2].concat(u16(20),u16(20),u16(0),u16(0),u16(0),u16(0),u32(crc),u32(sz),u32(sz),u16(name.length),u16(0),u16(0),u16(0),u16(0),u32(0),u32(off));
    central.push(new Uint8Array(ch),name);
    off+=lh.length+name.length+sz;
  });
  var cdSize=0;central.forEach(function(c){cdSize+=c.length});
  var end=[80,75,5,6,0,0,0,0].concat(u16(files.length),u16(files.length),u32(cdSize),u32(off),u16(0));
  return new Blob(chunks.concat(central,[new Uint8Array(end)]));
}
function xmlEsc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function docxBlob(title,text){
  var paras=text.split('\n').map(function(l){
    return '<w:p><w:pPr><w:bidi/></w:pPr><w:r><w:rPr><w:rtl/></w:rPr><w:t xml:space="preserve">'+xmlEsc(l)+'</w:t></w:r></w:p>';
  }).join('');
  var doc='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    +'<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'
    +'<w:p><w:pPr><w:bidi/></w:pPr><w:r><w:rPr><w:b/><w:sz w:val="32"/><w:rtl/></w:rPr><w:t>'+xmlEsc(title)+'</w:t></w:r></w:p>'
    +paras+'<w:sectPr/></w:body></w:document>';
  var ct='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    +'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
    +'<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
    +'<Default Extension="xml" ContentType="application/xml"/>'
    +'<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'
    +'</Types>';
  var rels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    +'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
    +'<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>'
    +'</Relationships>';
  return buildZip([{name:'[Content_Types].xml',data:ct},{name:'_rels/.rels',data:rels},{name:'word/document.xml',data:doc}]);
}
function xlsxBlob(text){
  var lines=text.split('\n');
  var rows=[];
  var table=lines.filter(function(l){return /^\s*\|/.test(l)});
  if(table.length>=2){
    table.forEach(function(l){
      if(/^\s*\|[\s:\-|]+\|\s*$/.test(l))return;
      var cells=l.replace(/^\s*\|/,'').replace(/\|\s*$/,'').split('|').map(function(c){return c.trim()});
      rows.push(cells);
    });
  }else{
    lines.forEach(function(l){rows.push([l])});
  }
  function col(n){var s='';n++;while(n>0){var m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=(n-1-m)/26}return s}
  var xmlRows=rows.map(function(r,ri){
    var cells=r.map(function(c,ci){
      return '<c r="'+col(ci)+(ri+1)+'" t="inlineStr"><is><t xml:space="preserve">'+xmlEsc(c)+'</t></is></c>';
    }).join('');
    return '<row r="'+(ri+1)+'">'+cells+'</row>';
  }).join('');
  var sheet='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    +'<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
    +'<sheetViews><sheetView rightToLeft="1" workbookViewId="0"/></sheetViews>'
    +'<sheetData>'+xmlRows+'</sheetData></worksheet>';
  var wb='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    +'<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'
    +'<sheets><sheet name="AlKabeer" sheetId="1" r:id="rId1"/></sheets></workbook>';
  var wbRels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    +'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
    +'<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>'
    +'</Relationships>';
  var ct='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    +'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
    +'<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
    +'<Default Extension="xml" ContentType="application/xml"/>'
    +'<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'
    +'<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'
    +'</Types>';
  var rels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    +'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
    +'<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>'
    +'</Relationships>';
  return buildZip([{name:'[Content_Types].xml',data:ct},{name:'_rels/.rels',data:rels},{name:'xl/workbook.xml',data:wb},{name:'xl/_rels/workbook.xml.rels',data:wbRels},{name:'xl/worksheets/sheet1.xml',data:sheet}]);
}
function msgToDocx(btn){
  var text=msgText(btn);
  if(!text)return;
  dl(docxBlob('AlKabeer AI',text),'AlKabeer_'+Date.now()+'.docx');
}
function msgToXlsx(btn){
  var text=msgText(btn);
  if(!text)return;
  dl(xlsxBlob(text),'AlKabeer_'+Date.now()+'.xlsx');
}

/* ---------- toast ---------- */
function toast(html,ms){
  var t=document.createElement('div');
  t.style.cssText='position:fixed;bottom:110px;left:50%;transform:translateX(-50%);z-index:120;background:#221c16;color:#f5ede0;border:1px solid rgba(194,135,30,.5);border-radius:14px;padding:14px 18px;max-width:420px;box-shadow:0 8px 30px rgba(0,0,0,.5);font:600 14px/1.6 system-ui;text-align:center';
  t.innerHTML=html;document.body.appendChild(t);
  if(ms)setTimeout(function(){t.remove()},ms);
  return t;
}
function beep(){
  try{
    var ac=new (window.AudioContext||window.webkitAudioContext)();
    var o=ac.createOscillator(),g=ac.createGain();
    o.connect(g);g.connect(ac.destination);o.frequency.value=740;
    g.gain.setValueAtTime(.12,ac.currentTime);
    o.start();o.stop(ac.currentTime+.25);
  }catch(e){}
}

/* ---------- reminders ---------- */
var RKEY='ak_reminders';
function loadR(){try{return JSON.parse(localStorage.getItem(RKEY)||'[]')}catch(e){return[]}}
function saveR(r){try{localStorage.setItem(RKEY,JSON.stringify(r))}catch(e){}}
function fireR(r){
  beep();
  var t=toast('<div style="font-size:16px;margin-bottom:8px">⏰ '+T('تذكير الكبير','AlKabeer reminder')+'</div><div>'+r.text.replace(/</g,'&lt;')+'</div>');
  var b=document.createElement('button');
  b.textContent=T('تمام يا كبير','OK boss');
  b.style.cssText='margin-top:10px;background:#b55224;color:#fff;border:0;border-radius:10px;padding:7px 20px;font:700 13px system-ui;cursor:pointer';
  b.onclick=function(){t.remove()};
  t.appendChild(b);
}
setInterval(function(){
  var rs=loadR(),now=Date.now(),keep=[];
  for(var i=0;i<rs.length;i++){if(rs[i].at<=now)fireR(rs[i]);else keep.push(rs[i])}
  if(keep.length!==rs.length)saveR(keep);
},10000);
function renderRList(){
  var ul=document.getElementById('ak-r-list');if(!ul)return;
  var rs=loadR();ul.innerHTML='';
  for(var i=0;i<rs.length;i++)(function(r){
    var li=document.createElement('li');
    li.style.cssText='display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid rgba(245,237,224,.12);font:13px system-ui;color:#f5ede0';
    var d=new Date(r.at);
    li.innerHTML='<span>'+r.text.replace(/</g,'&lt;')+'</span><span style="color:#b5a594;white-space:nowrap">'+d.toLocaleTimeString(isEn()?'en-US':'ar-EG',{hour:'2-digit',minute:'2-digit'})+'</span>';
    var x=document.createElement('button');x.textContent='✕';
    x.style.cssText='background:none;border:0;color:#b5a594;cursor:pointer;font-size:13px';
    x.onclick=function(){saveR(loadR().filter(function(q){return q.id!==r.id}));renderRList()};
    li.appendChild(x);ul.appendChild(li);
  })(rs[i]);
}
function mkReminders(){
  if(document.getElementById('ak-rem-btn')||!document.body)return;
  var b=document.createElement('button');
  b.id='ak-rem-btn';b.type='button';b.textContent='⏰';
  b.title=T('التذكيرات','Reminders');
  b.style.cssText='position:fixed;top:64px;left:64px;z-index:90;width:34px;height:32px;border-radius:999px;border:1px solid rgba(194,135,30,.5);background:rgba(20,18,15,.72);color:#f3ead9;font-size:15px;cursor:pointer;backdrop-filter:blur(6px)';
  b.onclick=function(){
    var p=document.getElementById('ak-rem-panel');
    if(p){p.remove();return}
    p=document.createElement('div');p.id='ak-rem-panel';
    p.style.cssText='position:fixed;top:108px;inset-inline-end:16px;z-index:110;width:320px;background:#1b1712;border:1px solid rgba(194,135,30,.5);border-radius:16px;padding:16px;box-shadow:0 12px 40px rgba(0,0,0,.55)';
    p.innerHTML='<div style="font:700 15px system-ui;color:#f5ede0;margin-bottom:10px">⏰ '+T('تذكيرات الكبير','AlKabeer reminders')+'</div>'
      +'<input id="ak-r-text" placeholder="'+T('فكرك بإيه؟','Remind you of what?')+'" style="width:100%;box-sizing:border-box;background:#221c16;border:1px solid #3a3026;border-radius:10px;padding:9px 12px;color:#f5ede0;font:14px system-ui;margin-bottom:8px">'
      +'<div style="display:flex;gap:8px;margin-bottom:10px">'
      +'<input id="ak-r-n" type="number" min="1" value="30" style="width:70px;background:#221c16;border:1px solid #3a3026;border-radius:10px;padding:8px;color:#f5ede0;font:14px system-ui">'
      +'<select id="ak-r-u" style="flex:1;background:#221c16;border:1px solid #3a3026;border-radius:10px;padding:8px;color:#f5ede0;font:14px system-ui">'
      +'<option value="60">'+T('دقايق','minutes')+'</option><option value="3600">'+T('ساعات','hours')+'</option></select></div>'
      +'<button id="ak-r-add" style="width:100%;background:#b55224;color:#fff;border:0;border-radius:10px;padding:10px;font:700 14px system-ui;cursor:pointer">'+T('اضبط التذكير','Set reminder')+'</button>'
      +'<button id="ak-r-push" style="width:100%;margin-top:8px;background:#221c16;border:1px solid #9b6038;color:#f5ede0;border-radius:10px;padding:10px;font:700 14px system-ui;cursor:pointer">'+T('إشعارات والموبايل مقفول 🔔','Notifications while the phone is locked 🔔')+'</button>'
      +'<ul id="ak-r-list" style="list-style:none;margin:12px 0 0;padding:0;max-height:180px;overflow:auto"></ul>'
      +'<div style="margin-top:8px;font:11px system-ui;color:#8c7a69">'+T('التذكير بيشتغل والتطبيق مفتوح بس','Reminders fire while the app is open')+'</div>';
    document.body.appendChild(p);
    renderRList();
    p.querySelector('#ak-r-add').onclick=function(){
      var tx=p.querySelector('#ak-r-text').value.trim();
      var n=parseInt(p.querySelector('#ak-r-n').value,10);
      var u=parseInt(p.querySelector('#ak-r-u').value,10);
      if(!tx||!n||n<1){p.querySelector('#ak-r-text').focus();return}
      var rs=loadR();rs.push({id:'r'+Date.now(),text:tx,at:Date.now()+n*u*1000});
      saveR(rs);p.querySelector('#ak-r-text').value='';renderRList();
      toast(T('اتظبط يا كبير، هفكرك ✅','Set, boss. I will remind you ✅'),2500);
    };
    var pb=p.querySelector('#ak-r-push');
    if(window.akPush&&akPush.open)pb.onclick=function(){akPush.open()};
    else{pb.disabled=true;pb.textContent=T('الإشعارات الخارجية مش متاحة هنا','Push notifications unavailable here')}
  };
  document.body.appendChild(b);
}
/* chat intent: فكرني/ذكرني -> prefill panel */
function watchIntent(){
  document.addEventListener('keydown',function(e){
    if(e.key!=='Enter'||e.shiftKey)return;
    var el=e.target;
    if(!el||!el.tagName||(el.tagName!=='TEXTAREA'&&el.tagName!=='INPUT'))return;
    var v=(el.value||'').trim();
    if(!/فكرني|فكّرني|ذكرني|ذكّرني/.test(v))return;
    setTimeout(function(){
      var btn=document.getElementById('ak-rem-btn');if(!btn)return;
      btn.click();
      var t=document.getElementById('ak-r-text');if(t)t.value=v;
      var m=v.match(/بعد\s+(\d+)\s*(دقيقة|دقايق|دقيقه|ساعة|ساعات|ساعه)/);
      if(m){
        var n=document.getElementById('ak-r-n'),u=document.getElementById('ak-r-u');
        if(n)n.value=m[1];
        if(u)u.value=/ساع/.test(m[2])?'3600':'60';
      }
    },600);
  },true);
}

/* ---------- studio download + PDF buttons (observer) ---------- */
function findPreviewIframe(){
  var f=document.querySelectorAll('iframe');
  for(var i=0;i<f.length;i++){
    var s='';try{s=f[i].srcdoc||f[i].getAttribute('srcdoc')||''}catch(e){}
    if(s&&s.length>50)return f[i];
  }
  return null;
}
function injectButtons(){
  /* studio download: next to copy button in code studio */
  var btns=document.querySelectorAll('button');
  for(var i=0;i<btns.length;i++){
    var b=btns[i],tx=(b.textContent||'').trim();
    if((tx==='نسخ'||tx==='اتنسخ')&&!document.getElementById('ak-dl-proj')&&(findPreviewIframe()||document.querySelector('textarea.font-mono'))){
      var d=document.createElement('button');
      d.id='ak-dl-proj';d.type='button';
      d.textContent=T('تحميل','Download');
      d.style.cssText='border-radius:8px;padding:6px 12px;font:700 12px system-ui;border:1px solid rgba(194,135,30,.5);background:#221c16;color:#f5ede0;cursor:pointer;margin-inline-start:6px';
      d.onclick=function(){
        var code='';
        var ta=document.querySelector('textarea.font-mono');
        if(ta&&ta.value&&ta.value.length>50)code=ta.value;
        if(!code){var fr=findPreviewIframe();if(fr)code=fr.srcdoc||fr.getAttribute('srcdoc')||''}
        if(code)dl(new Blob([code],{type:'text/html'}),'AlKabeer_'+Date.now()+'.html');
      };
      b.parentElement.insertBefore(d,b.nextSibling);
    }
  }
  /* PDF button on assistant message action rows */
  var spans=document.querySelectorAll('main button');
  for(var s2=0;s2<spans.length;s2++){
    var row=spans[s2];
    if(row.dataset.akpdf)continue;
    var svg=row.querySelector('svg');
    /* assistant action rows contain a copy icon button; anchor on rows that include one */
    if(!svg)continue;
    var parent=row.parentElement;
    if(!parent||parent.dataset.akpdfDone)continue;
    var kids=parent.querySelectorAll('button');
    var hasCopy=false,hasLike=false;
    for(var k2=0;k2<kids.length;k2++){
      var lb=(kids[k2].getAttribute('aria-label')||'')+' '+(kids[k2].getAttribute('title')||'');
      if(/نسخ النص|نسخ|copy/i.test(lb))hasCopy=true;
      if(/رد مفيد|رد غير دقيق|إعجاب|like|dislike/i.test(lb))hasLike=true;
    }
    if(hasCopy&&hasLike){
      parent.dataset.akpdfDone='1';
      function mkExpBtn(label,titleAr,titleEn,fn){
        var x=document.createElement('button');
        x.type='button';x.textContent=label;
        x.title=T(titleAr,titleEn);
        x.setAttribute('aria-label',T(titleAr,titleEn));
        x.style.cssText='font:700 10px system-ui;color:#8c7a69;background:none;border:0;cursor:pointer;padding:4px 2px';
        x.onmouseenter=function(){x.style.color='#c2871e'};
        x.onmouseleave=function(){x.style.color='#8c7a69'};
        x.onclick=function(){fn(x)};
        return x;
      }
      var pb=mkExpBtn('PDF','حفظ الرد كملف PDF','Save reply as PDF',msgToPdf);
      var wb2=mkExpBtn('Word','حفظ الرد كملف Word','Save reply as Word',msgToDocx);
      var xb=mkExpBtn('Excel','حفظ الرد كملف Excel','Save reply as Excel',msgToXlsx);
      parent.insertBefore(xb,parent.firstChild);
      parent.insertBefore(wb2,parent.firstChild);
      parent.insertBefore(pb,parent.firstChild);
      row.dataset.akpdf='1';
    }
  }
}
/* ---------- ملفات جوجل (شيت ودوكس) ---------- */
function mkDocsBtn(){
  if(document.getElementById('ak-docs-btn')||!document.body)return;
  var b=document.createElement('button');
  b.id='ak-docs-btn';b.type='button';b.textContent='📊';
  b.title=T('ملفات جوجل: شيت ودوكس','Google files: Sheets and Docs');
  b.style.cssText='position:fixed;top:64px;left:112px;z-index:90;width:34px;height:32px;border-radius:999px;border:1px solid rgba(194,135,30,.5);background:rgba(20,18,15,.72);color:#f3ead9;font-size:15px;cursor:pointer;backdrop-filter:blur(6px)';
  b.onclick=function(){if(window.akDocs&&akDocs.open){akDocs.open()}else{var t=document.createElement('div');t.textContent=T('أداة ملفات جوجل لسه بتحمّل، جرّب بعد ثواني','Google files tool is still loading, try again in a few seconds');t.style.cssText='position:fixed;bottom:90px;left:50%;transform:translateX(-50%);background:#221c16;color:#f5ede0;padding:10px 16px;border-radius:12px;z-index:99999;font:14px system-ui';document.body.appendChild(t);setTimeout(function(){t.remove()},2600)}};
  document.body.appendChild(b);
}
watchIntent();
var o=new MutationObserver(function(){mkReminders();mkDocsBtn();injectButtons()});
o.observe(document.documentElement,{childList:true,subtree:true});
mkReminders();mkDocsBtn();injectButtons();
})();
