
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

/* Hero scene, design 01: layered solid triangles and solid dots, mouse reactive */
(function(){
var cv=document.getElementById("hero-canvas");if(!cv)return;
var ctx=cv.getContext("2d"),w,h,dpr,raf,t=0,pts=[];
var mouse={x:-9999,y:-9999,tx:-9999,ty:-9999};
function resize(){dpr=Math.min(window.devicePixelRatio||1,1.6);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*dpr;cv.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 var n=w<640?70:150;pts=[];for(var i=0;i<n;i++)pts.push({x:Math.random()*w,y:Math.random()*h,z:.4+Math.random()*.6,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,r:1.6+Math.random()*3.2,ph:Math.random()*6.28,c:i%3===0?"#FFFFFF":"#19C2E6",tri:i%7===0});}
resize();window.addEventListener("resize",resize);
var hero=cv.parentElement;
hero.addEventListener("pointermove",function(e){var r=cv.getBoundingClientRect();mouse.tx=e.clientX-r.left;mouse.ty=e.clientY-r.top});
hero.addEventListener("pointerleave",function(){mouse.tx=-9999;mouse.ty=-9999});
function tri(cx,cy,R,rot,fill){ctx.beginPath();for(var i=0;i<3;i++){var a=rot+i*Math.PI*2/3-Math.PI/2,x=cx+Math.cos(a)*R,y=cy+Math.sin(a)*R;i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
function frame(){
 t+=.008;mouse.x+=(mouse.tx-mouse.x)*.06;mouse.y+=(mouse.ty-mouse.y)*.06;
 ctx.clearRect(0,0,w,h);
 var mobile=w<760,cx=mobile?w*.5:w*.75,cy=mobile?h*.88:h*.46;
 var R=Math.min(w,h)*(mobile?.19:.32)*(1+Math.sin(t*1.4)*.02);
 var tiltX=mouse.x>-900?(mouse.x/w-.5)*.55:Math.sin(t*.6)*.16;
 var tiltY=mouse.y>-900?(mouse.y/h-.5)*.4:Math.cos(t*.5)*.12;
 pts.forEach(function(p){
  p.x+=p.vx+Math.sin(t*2+p.ph)*.14;p.y+=p.vy+Math.cos(t*1.7+p.ph)*.14;
  if(p.x<-10)p.x=w+10;if(p.x>w+10)p.x=-10;if(p.y<-10)p.y=h+10;if(p.y>h+10)p.y=-10;
  var dx=p.x-mouse.x,dy=p.y-mouse.y,d=Math.hypot(dx,dy),ox=0,oy=0;
  if(d<170&&d>0){var f=(170-d)/170*30;ox=dx/d*f;oy=dy/d*f}
  if(p.tri)tri(p.x+ox,p.y+oy,p.r*2.6,t*1.2+p.ph,p.c);
  else{ctx.beginPath();ctx.arc(p.x+ox,p.y+oy,p.r*p.z,0,6.29);ctx.fillStyle=p.c;ctx.fill()}
 });
 var rot=t*.22+tiltX;
 tri(cx+R*.14,cy+R*.10,R*1.12,-rot*.55+tiltY,"#122E52");
 tri(cx,cy,R,rot,"#19C2E6");
 tri(cx,cy,R*.62,-rot*.7+tiltY,"#0A1F3C");
 tri(cx,cy,R*.34,rot*1.3,"#FFFFFF");
 for(var i=0;i<3;i++){
  var a=rot+i*Math.PI*2/3-Math.PI/2;
  ctx.beginPath();ctx.arc(cx+Math.cos(a)*R,cy+Math.sin(a)*R,7,0,6.29);ctx.fillStyle="#FFFFFF";ctx.fill();
  var a2=-t*.5+i*Math.PI*2/3;
  ctx.beginPath();ctx.arc(cx+Math.cos(a2)*R*1.34,cy+Math.sin(a2)*R*1.34*.82,5,0,6.29);ctx.fillStyle="#19C2E6";ctx.fill();
  var a3=t*.34+i*Math.PI*2/3+1;
  tri(cx+Math.cos(a3)*R*1.52,cy+Math.sin(a3)*R*1.52*.8,11,a3,"#FFFFFF");
 }
 raf=requestAnimationFrame(frame);
}
frame();
})();
