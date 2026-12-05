/* رسايل صوتية للكبير: اضغط المايك → اتكلم → الكبير يسمعك ويرد عليك، وبعدها يرد بصوته */
(function(){
'use strict';
if(window.__akVoiceInit)return;window.__akVoiceInit=1;
var rec=null,stream=null,chunks=[],busy=false,autoStopT=null,lastCount=0;

function toast(msg){
  try{
    var t=document.getElementById('akv-toast');
    if(!t){
      t=document.createElement('div');t.id='akv-toast';
      t.style.cssText='position:fixed;left:50%;bottom:110px;transform:translateX(-50%);background:#231810;color:#f5ede0;padding:10px 16px;border-radius:12px;font-size:14px;z-index:99999;max-width:88vw;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.4);direction:rtl;transition:opacity .25s;opacity:0;pointer-events:none';
      document.body.appendChild(t);
    }
    t.textContent=msg;t.style.opacity='1';
    clearTimeout(toast._t);toast._t=setTimeout(function(){t.style.opacity='0'},3000);
  }catch(e){}
}
function findMic(){
  return document.querySelector('button[aria-label="إملاء صوتي"]')||document.querySelector('button[title="إملاء صوتي"]');
}
function micState(on){
  var b=findMic();if(!b)return;
  if(on){b.style.background='#b3261e';b.style.color='#fff'}
  else{b.style.background='';b.style.color=''}
}
function composerInput(){
  return [].slice.call(document.querySelectorAll('input[type="text"]')).filter(function(e){
    return e.offsetParent!==null&&(e.placeholder||'').indexOf('اسأل')>=0;
  })[0];
}
function setInput(inp,val){
  var st=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;
  st.call(inp,val);
  inp.dispatchEvent(new Event('input',{bubbles:true}));
}
function b64Of(blob){
  return new Promise(function(res,rej){
    var r=new FileReader();
    r.onload=function(){var s=String(r.result||''),i=s.indexOf(',');res(s.slice(i+1))};
    r.onerror=rej;r.readAsDataURL(blob);
  });
}
async function toWav(blob){
  var ab=await blob.arrayBuffer();
  var AC=window.AudioContext||window.webkitAudioContext;
  var ac=new AC();
  var buf=await ac.decodeAudioData(ab);
  try{ac.close&&ac.close()}catch(e){}
  var ch0=buf.getChannelData(0),n=ch0.length,sr=buf.sampleRate;
  if(buf.numberOfChannels>1){
    var ch1=buf.getChannelData(1);
    for(var i=0;i<n;i++)ch0[i]=(ch0[i]+ch1[i])/2;
  }
  var pcm=new Int16Array(n);
  for(var j=0;j<n;j++){var v=Math.max(-1,Math.min(1,ch0[j]));pcm[j]=v<0?v*0x8000:v*0x7fff}
  var bytes=new Uint8Array(pcm.buffer),s='',ck=0x8000;
  for(var k=0;k<bytes.length;k+=ck)s+=String.fromCharCode.apply(null,bytes.subarray(k,k+ck));
  var bin=atob(btoa(s)),len=bin.length,h=new ArrayBuffer(44+len),dv=new DataView(h);
  function w(o,str){for(var q=0;q<str.length;q++)dv.setUint8(o+q,str.charCodeAt(q))}
  w(0,'RIFF');dv.setUint32(4,36+len,true);w(8,'WAVEfmt ');dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);
  dv.setUint32(24,sr,true);dv.setUint32(28,sr*2,true);dv.setUint16(32,2,true);dv.setUint16(34,16,true);w(36,'data');dv.setUint32(40,len,true);
  var u=new Uint8Array(h);
  for(var m=0;m<len;m++)u[44+m]=bin.charCodeAt(m);
  var s2='',c2=0x8000;
  for(var p=0;p<u.length;p+=c2)s2+=String.fromCharCode.apply(null,u.subarray(p,p+c2));
  return btoa(s2);
}
async function transcribe(b64){
  var r=await fetch('/api/stt',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({audioBase64:b64,audioMimeType:'audio/wav'})});
  var d={};try{d=await r.json()}catch(e){}
  if(!r.ok||d.error)throw new Error(d.error||'stt');
  return String(d.text||'').trim();
}
function countListen(){
  return [].slice.call(document.querySelectorAll('button[title]')).filter(function(x){
    return (x.getAttribute('title')||'').indexOf('اسمع الرد')>=0;
  }).length;
}
function armAutoSpeak(){
  lastCount=countListen();
  window.__akVoiceReply=true;
}
var mo=new MutationObserver(function(){
  if(!window.__akVoiceReply)return;
  var c=countListen();
  if(c<=lastCount)return;
  window.__akVoiceReply=false;
  var btns=[].slice.call(document.querySelectorAll('button[title]')).filter(function(x){
    return (x.getAttribute('title')||'').indexOf('اسمع الرد')>=0;
  });
  var last=btns[btns.length-1];
  if(last)setTimeout(function(){try{last.click()}catch(e){}},600);
});
function startObs(){
  try{mo.observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
}
async function startRec(){
  if(busy)return;
  busy=true;
  try{
    stream=await navigator.mediaDevices.getUserMedia({audio:true});
  }catch(e){
    busy=false;toast('محتاج إذن المايك عشان تبعت رسالة صوتية');return;
  }
  var mime='';
  try{
    if(window.MediaRecorder){
      if(MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported('audio/webm'))mime='audio/webm';
      else if(MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported('audio/mp4'))mime='audio/mp4';
      else if(MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported('audio/ogg'))mime='audio/ogg';
    }
  }catch(e){}
  try{rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream)}
  catch(e){rec=new MediaRecorder(stream)}
  chunks=[];
  rec.ondataavailable=function(e){if(e.data&&e.data.size>0)chunks.push(e.data)};
  rec.onstop=async function(){
    try{stream.getTracks().forEach(function(t){t.stop()})}catch(e){}
    micState(false);busy=false;clearTimeout(autoStopT);
    var blob=new Blob(chunks,{type:(rec&&rec.mimeType)||mime||'audio/webm'});
    if(blob.size<2000){toast('التسجيل قصير أوي، اضغط المايك واتكلم شوية وبعدين اضغط تاني');return}
    toast('بسمع رسالتك...');
    try{
      var wavB64=await toWav(blob);
      var txt=await transcribe(wavB64);
      if(!txt){toast('مقدرتش أسمع كلام واضح، جرّب تاني');return}
      var inp=composerInput();
      if(!inp){toast(txt);return}
      setInput(inp,txt);
      armAutoSpeak();
      setTimeout(function(){
        try{var f=inp.closest('form');if(f)f.requestSubmit()}catch(e){}
      },160);
    }catch(e){
      toast('حصلت مشكلة في تفريغ الصوت، جرّب تاني');
    }
  };
  try{
    rec.start();
    micState(true);
    toast('بتسجل... اتكلم عادي، واضغط المايك تاني لما تخلص');
    autoStopT=setTimeout(function(){try{if(rec&&rec.state==='recording')rec.stop()}catch(e){}},60000);
  }catch(e){
    busy=false;micState(false);toast('تعذر بدء التسجيل على الجهاز ده');
  }
}
function stopRec(){
  try{if(rec&&rec.state!=='inactive')rec.stop()}catch(e){}
}
function onClick(e){
  var b=e.target&&e.target.closest?e.target.closest('button[aria-label="إملاء صوتي"],button[title="إملاء صوتي"]'):null;
  if(!b)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(rec&&rec.state==='recording'){stopRec();return}
  startRec();
}
function boot(){
  document.addEventListener('click',onClick,true);
  startObs();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);
else boot();
})();

/* ===== شريحة ملف PDF بدل معاينة الصورة المكسورة ===== */
(function(){
  var PDF_CHIP='akv-pdfchip';
  function fix(){
    try{
      var imgs=document.querySelectorAll('img[src^="data:application/pdf"]');
      for(var i=0;i<imgs.length;i++){
        var im=imgs[i];
        var host=im.parentElement;
        if(!host)continue;
        if(host.querySelector('.'+PDF_CHIP))continue;
        im.style.display='none';
        var chip=document.createElement('div');
        chip.className=PDF_CHIP;
        chip.style.cssText='display:flex;align-items:center;gap:6px;padding:8px 12px;border-radius:12px;background:#2a2622;color:#f5ede0;font-size:13px;direction:rtl';
        chip.textContent='ملف PDF جاهز — اسألني عنه';
        host.appendChild(chip);
      }
    }catch(e){}
  }
  try{
    var mo2=new MutationObserver(fix);
    mo2.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
  }catch(e){}
})();
