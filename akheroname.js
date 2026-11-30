
(function(){
  function cap(){
    if(document.getElementById("ak-hero-name"))return;
    var imgs=document.querySelectorAll("img");
    for(var i=0;i<imgs.length;i++){
      var p=imgs[i].parentElement;
      if(!p)continue;
      var c=String(p.className||"");
      if(c.indexOf("h-20")<0||c.indexOf("rounded-full")<0)continue;
      p.style.marginBottom="10px";
      var d=document.createElement("div");
      d.id="ak-hero-name";
      d.dir="ltr";
      d.textContent="AlKabeer AI";
      d.style.cssText="font-size:24px;font-weight:800;letter-spacing:.4px;margin:0 0 14px;";
      if(p.parentElement)p.parentElement.insertBefore(d,p.nextSibling);
      return;
    }
  }
  var o=new MutationObserver(function(){cap()});
  o.observe(document.documentElement,{childList:true,subtree:true});
  cap();
})();
