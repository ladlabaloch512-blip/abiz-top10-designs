
(function(){
"use strict";
var $=function(s,c){return (c||document).querySelector(s)};
var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
/* header + drawer */
var header=$("header"),burger=$(".burger"),drawer=$(".drawer");
function onScroll(){if(header)header.classList.toggle("scrolled",window.scrollY>30)}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();
if(burger&&drawer){burger.addEventListener("click",function(){var open=drawer.classList.toggle("open");burger.classList.toggle("open",open);burger.setAttribute("aria-expanded",open);if(open&&header)header.classList.add("scrolled")});
$$("a",drawer).forEach(function(a){a.addEventListener("click",function(){drawer.classList.remove("open");burger.classList.remove("open")})});}
/* scroll reveals */
var revealEls=$$(".reveal,[data-reveal]");
if("IntersectionObserver" in window&&revealEls.length){
 document.documentElement.classList.add("armed");
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.1});
 revealEls.forEach(function(el,i){el.style.transitionDelay=(el.dataset.delay?+el.dataset.delay/1000:(i%4)*.07)+"s";io.observe(el)});
}
/* faq accordions (both markups) */
$$(".faq-item").forEach(function(item){
 var btn=item.querySelector("button"),ans=item.querySelector(".ans,.faq-a");
 if(!btn||!ans)return;
 if(item.classList.contains("open"))ans.style.maxHeight=ans.scrollHeight+"px";
 btn.addEventListener("click",function(){
  var was=item.classList.contains("open");
  var group=item.parentElement?$$(".faq-item",item.parentElement):[item];
  group.forEach(function(it){it.classList.remove("open");var a=it.querySelector(".ans,.faq-a");if(a)a.style.maxHeight="0";var b=it.querySelector("button");if(b)b.setAttribute("aria-expanded","false")});
  if(!was){item.classList.add("open");ans.style.maxHeight=ans.scrollHeight+"px";btn.setAttribute("aria-expanded","true")}
 });
});
/* portfolio filter + search, blog filter */
function cardFilter(btnSel,cardSel,searchSel){
 var btns=$$(btnSel),cards=$$(cardSel),search=searchSel?$(searchSel):null,active="All";
 if(!btns.length||!cards.length)return;
 function apply(){
  var q=search?search.value.trim().toLowerCase():"";
  cards.forEach(function(c){
   var cat=c.dataset.cat||"",hay=(c.dataset.search||c.textContent||"").toLowerCase();
   var show=(active==="All"||cat===active)&&(!q||hay.indexOf(q)>-1);
   c.style.display=show?"":"none";
  });
 }
 btns.forEach(function(b){b.addEventListener("click",function(){active=b.dataset.filter||b.dataset.cat||"All";btns.forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});apply()})});
 if(search)search.addEventListener("input",apply);
}
cardFilter(".pf-filter",".pf-card","#pf-search");
cardFilter("[data-blog-filter]",".blog-card",null);
/* pricing plan tabs */
var planTabs=$$(".plan-tab");
if(planTabs.length){
 planTabs.forEach(function(tab){tab.addEventListener("click",function(){
  planTabs.forEach(function(t){t.setAttribute("aria-pressed",t===tab?"true":"false")});
  $$("[id^='plans-']").forEach(function(p){p.style.display=p.id==="plans-"+tab.dataset.plan?"":"none"});
 })});
 $$("[id^='plans-']").forEach(function(p,i){p.style.display=i===0?"":"none"});
}
/* contact form: compose a WhatsApp or email message, nothing is sent silently */
var form=$("#contact-form");
if(form){form.addEventListener("submit",function(e){
 e.preventDefault();
 var d=new FormData(form),lines=[];
 ["name","email","mobile","type","budget","message"].forEach(function(k){var v=(d.get(k)||"").toString().trim();if(v)lines.push(k.charAt(0).toUpperCase()+k.slice(1)+": "+v)});
 var text="Hello ABIZ, I want to start a project.\n"+lines.join("\n");
 if((d.get("channel")||"WhatsApp")==="Email"){window.location.href="mailto:contact@abizglobalservices.com?subject="+encodeURIComponent("New project enquiry")+"&body="+encodeURIComponent(text)}
 else{window.open("https://wa.me/923185802098?text="+encodeURIComponent(text),"_blank","noopener")}
});}
})();

(function(){
"use strict";
var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
/* blog topic filter */
var blogBtns=$$(".blog-filters button"),blogCards=$$(".blog-card"),blogCount=document.getElementById("blog-count");
if(blogBtns.length&&blogCards.length){
 blogBtns.forEach(function(b){b.addEventListener("click",function(){
  blogBtns.forEach(function(x){x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b?"true":"false")});
  var f=b.dataset.filter,shown=0;
  blogCards.forEach(function(c){var show=f==="All guides"||c.dataset.cat===f;c.style.display=show?"":"none";if(show)shown++});
  if(blogCount)blogCount.textContent="Showing "+shown+" of "+blogCards.length+" guides";
 })});
}
/* portfolio count + empty state */
var pfCards=$$(".pf-card"),pfCount=document.getElementById("pf-count"),pfEmpty=document.getElementById("pf-empty");
if(pfCards.length&&(pfCount||pfEmpty)){
 var update=function(){
  var shown=pfCards.filter(function(c){return c.style.display!=="none"}).length;
  if(pfCount)pfCount.textContent="Showing "+shown+" of "+pfCards.length+" projects";
  if(pfEmpty)pfEmpty.hidden=shown>0;
 };
 var obs=new MutationObserver(update);
 pfCards.forEach(function(c){obs.observe(c,{attributes:true,attributeFilter:["style"]})});
 update();
}
/* services page preview swap */
var svcItems=$$(".svc-item[data-preview]"),prevImgs=$$(".svc-preview-frame img"),cap=document.getElementById("svc-preview-cap");
if(svcItems.length&&prevImgs.length){
 svcItems.forEach(function(item){
  var show=function(){
   var i=+item.dataset.preview;
   prevImgs.forEach(function(img,j){img.classList.toggle("is-active",j===i)});
   if(cap&&prevImgs[i])cap.textContent=prevImgs[i].alt.replace(/ preview$/,"");
  };
  item.addEventListener("mouseenter",show);item.addEventListener("focus",show);
 });
}
})();

/* Hero scene, design 02: layered solid morphing blobs and solid drops, mouse reactive */
(function(){
var cv=document.getElementById("hero-canvas");if(!cv)return;
var ctx=cv.getContext("2d"),w,h,dpr,raf,t=0;
var mouse={x:.72,y:.36,tx:.72,ty:.36};
function resize(){dpr=Math.min(window.devicePixelRatio||1,1.6);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*dpr;cv.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
resize();window.addEventListener("resize",resize);
var hero=cv.parentElement;
hero.addEventListener("pointermove",function(e){var r=cv.getBoundingClientRect();mouse.tx=(e.clientX-r.left)/w;mouse.ty=(e.clientY-r.top)/h});
hero.addEventListener("pointerleave",function(){mouse.tx=.72;mouse.ty=.36});
function blob(cx,cy,R,seed,amp,fill){
 var pts=[];
 for(var i=0;i<=90;i++){var a=i/90*Math.PI*2;var n=Math.sin(a*3+t*1.5+seed)*.16+Math.sin(a*5-t*2.1+seed*2)*.09+Math.cos(a*2+t*.9)*.12;var r=R*(1+n*amp);pts.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r*.92])}
 ctx.beginPath();
 pts.forEach(function(p,i){if(i===0)ctx.moveTo(p[0],p[1]);else{var q=pts[i-1];ctx.quadraticCurveTo(q[0],q[1],(q[0]+p[0])/2,(q[1]+p[1])/2)}});
 ctx.closePath();ctx.fillStyle=fill;ctx.fill();
}
function frame(){
 t+=.011;mouse.x+=(mouse.tx-mouse.x)*.045;mouse.y+=(mouse.ty-mouse.y)*.045;
 ctx.clearRect(0,0,w,h);
 var mobile=w<760,baseX=mobile?w*.86:w*.845,baseY=mobile?h*.14:h*.37;
 var cx=baseX+(mouse.x-.72)*w*.14+Math.sin(t*.7)*16;
 var cy=baseY+(mouse.y-.36)*h*.16+Math.cos(t*.9)*14;
 var R=Math.min(w,h)*(mobile?.20:.205);
 for(var i=0;i<3;i++){
  var a=t*(.55+i*.16)+i*2.15,dist=R*(1.38+Math.sin(t*1.3+i*2)*.24);
  blob(cx+Math.cos(a)*dist,cy+Math.sin(a)*dist*.78,R*(.22-i*.04),i*2.4,1.25,i===1?"#FFFFFF":"#19C2E6");
 }
 blob(cx+R*.13,cy+R*.12,R*1.06,1.7,.8,"#122E52");
 blob(cx,cy,R,0,.8,"#19C2E6");
 blob(cx-R*.10,cy-R*.08,R*.58,3.1,.9,"#FFFFFF");
 blob(cx-R*.10,cy-R*.08,R*.30,5.2,1,"#0A1F3C");
 for(var j=0;j<42;j++){
  var x=(Math.sin(j*127.1)*.5+.5)*w,y=((Math.cos(j*311.7)*.5+.5)*h+t*16*(1+j%3))%h;
  ctx.beginPath();ctx.arc(x,y,1.8+(j%3)*1.1,0,6.29);ctx.fillStyle=j%3===0?"#FFFFFF":"#19C2E6";ctx.fill();
 }
 raf=requestAnimationFrame(frame);
}
frame();
})();
