/* فهم الفيديو في الكبير: لو المستخدم بعت فيديو، بناخد 6 فريمات منه ونحطهم في صورة واحدة مع توقيت كل فريم، والكبير يقراها كأنها قصة الفيديو */
(function(){
'use strict';
if(window.__akVideoInit)return;window.__akVideoInit=1;
var patched=[];

function toast(msg){
  try{
    var t=document.getElementById('akvid-toast');
    if(!t){
      t=document.createElement('div');t.id='akvid-toast';
      t.style.cssText='position:fixed;left:50%;bottom:110px;transform:translateX(-50%);background:#231810;color:#f5ede0;padding:10px 16px;border-radius:12px;font-size:14px;z-index:99999;max-width:88vw;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.4);direction:rtl;transition:opacity .25s;opacity:0;pointer-events:none';
      document.body.appendChild(t);
    }
    t.textContent=msg;t.style.opacity='1';
    clearTimeout(toast._t);toast._t=setTimeout(function(){t.style.opacity='0'},3500);
  }catch(e){}
}

function buildSheet(video,file,done){
  var dur=isFinite(video.duration)&&video.duration>0.3?video.duration:6;
  var N=6,times=[];
  for(var i=0;i<N;i++)times.push(Math.min(dur-0.05,Math.max(0.2,dur*(i+0.5)/N)));
  var vw=video.videoWidth||360,vh=video.videoHeight||270;
  var W=360,H=Math.max(120,Math.round(W*vh/vw));
  var head=30,cols=2,rows=3;
  var sheet=document.createElement('canvas');
  sheet.width=W*cols;sheet.height=head+H*rows;
  var cx=sheet.getContext('2d');
  cx.fillStyle='#111';cx.fillRect(0,0,sheet.width,sheet.height);
  cx.fillStyle='#f5ede0';cx.font='bold 15px sans-serif';cx.direction='rtl';cx.textAlign='right';
  cx.fillText('فريمات من فيديو ('+dur.toFixed(1)+' ثانية) — التوقيت تحت كل فريم',sheet.width-10,20);
  var idx=0;
  function next(){ if(idx>=times.length){finish();return;} video.currentTime=times[idx]; }
  video.onseeked=function(){
    var col=idx%cols,row=Math.floor(idx/cols);
    var x=col*W,y=head+row*H;
    try{cx.drawImage(video,x,y,W,H);}catch(e){}
    cx.fillStyle='rgba(0,0,0,.65)';cx.fillRect(x,y+H-22,W,22);
    cx.fillStyle='#fff';cx.font='13px sans-serif';cx.direction='ltr';cx.textAlign='left';
    cx.fillText(times[idx].toFixed(1)+'s',x+6,y+H-6);
    idx++;next();
  };
  function finish(){
    try{
      sheet.toBlob(function(blob){
        if(!blob){toast('مش قادر أقرا الفيديو ده');return;}
        var nm='video-frames-'+(String(file.name||'clip').replace(/[^\w.-]+/g,'-'))+'.jpg';
        var nf=new File([blob],nm,{type:'image/jpeg'});
        done(nf);
      },'image/jpeg',0.82);
    }catch(e){toast('مش قادر أقرا الفيديو ده');}
  }
  next();
}

function handleVideo(inp,file){
  toast('بشوف الفيديو ده…');
  var url=URL.createObjectURL(file);
  var v=document.createElement('video');
  v.src=url;v.muted=true;v.playsInline=true;v.preload='auto';
  var killed=false;
  function kill(){if(killed)return;killed=true;try{URL.revokeObjectURL(url);}catch(e){}}
  v.onerror=function(){kill();toast('صيغة الفيديو دي مش مقروءة عندي');};
  v.onloadedmetadata=function(){
    buildSheet(v,file,function(nf){
      kill();
      try{
        var dt=new DataTransfer();dt.items.add(nf);inp.files=dt.files;
      }catch(e){}
      try{inp.dispatchEvent(new Event('change',{bubbles:true}));}catch(e){}
    });
  };
  setTimeout(function(){ if(!killed&&!v.duration){kill();toast('الفيديو طويل أو مش مقروء، جرب فيديو أقصر');} },25000);
}

function patch(){
  var inp=document.querySelector("input[type='file']");
  if(!inp||patched.indexOf(inp)>=0)return;
  patched.push(inp);
  try{inp.setAttribute('accept','image/*,video/*,application/pdf,.pdf');}catch(e){}
  inp.addEventListener('change',function(e){
    var f=inp.files&&inp.files[0];
    if(!f)return;
    var isVid=/^video\//.test(f.type||'')||/\.(mp4|mov|m4v|webm|3gp|mkv|avi)$/i.test(f.name||'');
    if(!isVid)return;
    try{e.stopImmediatePropagation();e.preventDefault();}catch(err){}
    handleVideo(inp,f);
  },true);
}

setInterval(patch,1000);
if(document.readyState!=='loading')patch();else document.addEventListener('DOMContentLoaded',patch);
})();
