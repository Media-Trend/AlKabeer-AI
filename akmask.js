
(function(){
"use strict";
/* إخفاء أسماء المحركات عن واجهة المستخدم — أسماء عامة بدلها */
var R=[
["🎙 صوت الصعيدي (Fish Audio) - اختياري","🎙 الصوت الصعيدي - اختياري"],
["FISH_AUDIO_API_KEY","مفتاح الصوت الصعيدي"],
["GROQ_API_KEY","مفتاح المحرك السريع"],
["GEMINI_API_KEY","مفتاح المحرك المتقدم"],
["تعديل ذكي برؤية Gemini وضبط لوني فوري","تعديل ذكي بالرؤية الذكية وضبط لوني فوري"],
["تعديل ذكي بالذكاء الصناعي (Gemini Vision)","تعديل ذكي بالرؤية الذكية"],
["Gemini Vision","الرؤية الذكية"],
["openai/gpt-oss-120b","سريع · قياسي"],
["openai/gpt-oss-20b","سريع · خفيف"],
["gemini-3.7-flash","متقدم · أحدث"],
["gemini-3.6-flash","متقدم · متوازن"],
["gemini-3.5-flash","متقدم · اقتصادي"],
["نموذج Groq","الموديل"],
["مفتاح Groq","مفتاح المحرك السريع"],
["مفتاح Gemini","مفتاح المحرك المتقدم"],
["مفتاح Fish Audio","مفتاح الصوت الصعيدي"],
["برؤية Gemini","بالرؤية الذكية"],
["Fish Audio","الصوت الصعيدي"],
["Groq","سريع"],
["Gemini","متقدم"],
["Horde","الكبير"],
["Pollinations","استوديو الكبير"],
["pollinations","استوديو الكبير"]
];
function swap(s){
  if(!s||s.indexOf('G')+s.indexOf('F')+s.indexOf('H')+s.indexOf('o')+s.indexOf('p')<-4)return s;
  for(var i=0;i<R.length;i++){if(s.indexOf(R[i][0])>-1)s=s.split(R[i][0]).join(R[i][1])}
  return s;
}
function walk(){
  var it=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
  while(n=it.nextNode()){
    var p=n.parentElement;
    if(!p||/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName))continue;
    var v=n.nodeValue,nv=swap(v);
    if(nv!==v)n.nodeValue=nv;
  }
  var els=document.querySelectorAll('[placeholder],[aria-label],[title]');
  for(var i=0;i<els.length;i++){
    for(var j=0;j<3;j++){
      var a=['placeholder','aria-label','title'][j];
      var v2=els[i].getAttribute(a);
      if(!v2)continue;
      var nv2=swap(v2);
      if(nv2!==v2)els[i].setAttribute(a,nv2);
    }
  }
}
walk();
var o=new MutationObserver(function(){walk()});
o.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['placeholder','aria-label','title']});
})();
