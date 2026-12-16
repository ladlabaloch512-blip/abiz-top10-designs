

/* ---------- data (real content only) ---------- */
var stripImgs=["assets/work-shots/dclinics-org-desktop.jpg","assets/pukhtoon-1.jpg","assets/work-gallery/verone-online-2.jpg","assets/work-shots/accountinglodge-com-desktop.jpg","assets/work-gallery/giggleandgadgets-com-2.jpg","assets/work-shots/saacofragrances-com-desktop.jpg","assets/mdcat-1.jpg","assets/work-shots/zynveros-com-desktop.jpg","assets/work-shots/dastakdo-com-desktop.jpg","assets/work-shots/singlersports-com-desktop.jpg","assets/work-shots/nutricalfoods-com-desktop.jpg","assets/pukhtoon-2.jpg"];
var clients=["Kidoraa","Siddique Boot House","Pukhtoon Education","Signature Kitchens","DClinics","Verone","Karachi Jewellers","Giggle &amp; Gadgets"];
var tools=["WordPress","Shopify","WooCommerce","Figma","Meta Ads","Google Analytics","WhatsApp Business","Hostinger"];
var projects=[
 ["DClinics","Telemedicine platform that turns clinics and pharmacies into digital OPD hubs with online consultations.",["assets/work/dclinics-org.jpg","assets/work/dclinics-org.jpg","assets/work/dclinics-org.jpg","assets/work/dclinics-org.jpg","assets/work/dclinics-org.jpg"],"portfolio/dclinics-org/"],
 ["Pukhtoon Education","IELTS preparation platform with video courses, module practice and mock tests for language learners.",["assets/pukhtoon-2.jpg","assets/pukhtoon-3.jpg","assets/pukhtoon-1.jpg","assets/pukhtoon-3.jpg","assets/pukhtoon-2.jpg"],"portfolio/"],
 ["MDCAT Prep Master App","MDCAT preparation app with subject chapters, MCQs, mock tests and quizzes for medical entry test students.",["assets/mdcat-2.jpg","assets/mdcat-3.jpg","assets/mdcat-1.jpg","assets/mdcat-3.jpg","assets/mdcat-2.jpg"],"portfolio/"],
 ["Verone","Premium online experience for a luxury fashion brand, with elegant design and a smooth shopping flow worthy of a high-end label.",["assets/work-shots/verone-online-desktop.jpg","assets/work/verone-online.jpg","assets/work-shots/verone-online-mobile.jpg","assets/work/verone-online.jpg","assets/work-shots/verone-online-desktop.jpg"],"portfolio/verone-online/"]
];
var services=[
 ["Idea and Strategy","Defining product goals, user research, and strategic roadmaps.",["Research","Discovery","Strategy"],"assets/service-previews/strategy.png"],
 ["UX","User flows, wireframes, and interactive prototyping centered on human behavior.",["User Flow","Prototyping"],"assets/service-previews/ux.png"],
 ["UI and Brand","Visual identity, design systems, and responsive interfaces that stand out.",["Design System","Identity","UI Design"],"assets/service-previews/ui-brand.png"],
 ["Website Development","Clean, fast, high-performance responsive web code tailored for modern standards.",["WordPress","Custom builds","Speed and security"],"assets/service-previews/web-development.png"],
 ["E-commerce Stores","Scalable digital storefronts optimized for conversions and smooth checkouts.",["Shopify","WooCommerce","Payments and COD"],"assets/service-previews/e-commerce.png"],
 ["App Development","Native and cross-platform mobile applications designed for fluid performance.",["Android apps","Admin panels","APIs"],"assets/service-previews/app-development.png"],
 ["SEO and Marketing","Technical optimization, search visibility, and data-driven growth strategies.",["SEO","Meta ads","Analytics"],"assets/service-previews/seo.png"],
 ["Launch and Care","Post-launch monitoring, routine maintenance, and ongoing optimization.",["Support","Maintenance"],"assets/service-previews/launch-care.png"]
];
var stops=[
 ["Idea","M9 18h6M10 22h4M12 3a6 6 0 0 0-4 10c.8.7 1 1.4 1 3h6c0-1.6.2-2.3 1-3a6 6 0 0 0-4-10z","Defining vision, strategy, and project goals."],
 ["UX","M5 5h6v6H5zM13 13h6v6h-6zM11 8h5a3 3 0 0 1 3 3v2M13 16H8a3 3 0 0 1-3-3v-2","Research, wireframes, and intuitive user journeys."],
 ["UI","M4 4h16v16H4zM4 9h16M9 9v11","High-fidelity visual design and design systems."],
 ["Development","M8 6l-5 6 5 6M16 6l5 6-5 6","Clean, responsive, and robust coding."],
 ["SEO & Security","M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6zM9 12l2 2 4-4","Optimization, speed, and threat protection."],
 ["Launch","M12 15c5-4 7-9 7-13-4 0-9 2-13 7l-3 7 7-3zM9 12l3 3M5 19c-1 1-1.6 2.4-1.8 4.2C5 23 6.4 22.4 7.4 21.4","Deployment, testing, and going live."]
];
var reviews=[
 "\u201CExcellent work! They designed a clean, professional and fast website for our company. Communication was great throughout the project and all changes were done quickly. Highly recommended for anyone looking for a quality website.\u201D",
 "\u201CExcellent service\u201D",
 "\u201CAbiz services dealt with Very proffessional, and quick response very cooperative, and reasonable price with quality service provider, No any hidden charges\u201D",
 "\u201CMashallah! Behtreen work\u201D",
 "\u201CWe are extremely satisfied with the website development services. From start to finish, the team did their best to deliver exactly what we needed. Their professionalism, dedication, and excellent response throughout the process were truly appreciated. They were always cooperative, attentive to our requirements, and quick to respond to our queries. Overall, it was a great experience, and we highly recommend their services to anyone looking for quality website development.\u201D",
 "\u201CThank you so much for good work and your cooperate jazakallah\u201D",
 "\u201CThey did work as per my expectations and were right on time.\u201D",
 "\u201CVery good service Timely response and professional\u201D",
 "\u201CExcellent service from start to finish. The website was completed professionally, exactly as I wanted. Highly recommended!\u201D",
 "\u201CGreat Work, excellent work, work as per\u201D"
];
var faqs=[
 ["How much does a project cost?","It depends on the size of the project: a simple website, a full store and a mobile app are very different builds. After a short call we give you one clear quote, confirmed in writing before any work starts. No hidden charges later."],
 ["How long does it take?","A typical business website takes a few weeks, a store a little longer, and an app longer again. We agree a realistic timeline with you at the start and update you as each stage is done, so you always know where things stand."],
 ["Do you work with international clients?","Yes. We work with clients in Pakistan and abroad, and everything runs over chat, email and video calls, so distance is not a problem. You see designs and progress before anything goes live."],
 ["Do you build apps or just websites?","Both. We build company websites, online stores and mobile apps with their admin panels, so one team handles your whole product from design to launch."],
 ["Do you offer support after launch?","Yes, and it is a core part of how we work. Updates, fixes, security checks and small improvements are covered in our care plans, and help is one WhatsApp message away."]
];


(function(){
"use strict";
var $=function(s){return document.querySelector(s)};
var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
function fillStrip(el,imgs){if(!el)return;var html="";for(var r=0;r<2;r++)imgs.forEach(function(src,i){html+='<figure class="'+(i%3===1?"tall":"")+'"><img src="'+src+'" alt="" loading="lazy"></figure>'});el.innerHTML=html}
function fillMarquee(el,names){if(!el)return;var html="";for(var r=0;r<2;r++)names.forEach(function(n){html+="<span>"+n+"<i></i></span>"});el.innerHTML=html}
fillStrip($("#hero-strip"),stripImgs);
fillMarquee($("#client-track"),clients);
fillMarquee($("#tools-track"),tools);
var wg=$("#work-grid");
if(wg)wg.innerHTML=projects.map(function(p){
 return '<a class="folder reveal" href="'+(p[3]||"portfolio/")+'" aria-label="'+p[0]+', see in portfolio"><div class="fan">'+p[2].map(function(s){return '<img src="'+s+'" alt="'+p[0]+'" loading="lazy">'}).join("")+
 '</div><div class="folder-front"><h3>'+p[0]+'</h3><p>'+p[1]+'</p><span class="go">View project</span></div></a>';
}).join("");
var svcSlugs=["services/","services/brand-identity-design/","services/brand-identity-design/","services/custom-web-development/","services/custom-web-development/","services/software-app-development/","services/seo-growth/","services/"];
var sl=$("#svc-list");
if(sl)sl.innerHTML=services.map(function(s,i){
 return '<a class="svc-row reveal" href="'+svcSlugs[i]+'" data-img="'+s[3]+'"><h3>'+s[0]+'<span class="dot"></span></h3>'+
 '<div class="descwrap"><p class="desc">'+s[1]+'</p><div class="tags">'+s[2].map(function(t){return "<span>"+t+"</span>"}).join("")+'</div></div></a>';
}).join("");
/* service preview follows the mouse */
var prev=document.createElement("div");prev.id="svc-preview";prev.innerHTML='<img alt="">';document.body.appendChild(prev);
var prevImg=prev.querySelector("img");
$$(".svc-row").forEach(function(row){
 row.addEventListener("mouseenter",function(){prevImg.src=row.dataset.img;prev.classList.add("show")});
 row.addEventListener("mouseleave",function(){prev.classList.remove("show")});
});
document.addEventListener("mousemove",function(e){prev.style.left=(e.clientX+26)+"px";prev.style.top=(e.clientY-105)+"px"});
var st=$("#stops");
if(st)st.innerHTML=stops.map(function(s,i){
 return '<div class="stop reveal"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+s[1]+'"/></svg></span><h3><b>0'+(i+1)+'</b>'+s[0]+'</h3><div class="rule"></div><p>'+s[2]+'</p></div>';
}).join("");
var fl=$("#faq-list");
if(fl){fl.innerHTML=faqs.map(function(f,i){
 return '<div class="faq-item'+(i===0?" open":"")+'"><button class="faq-q" aria-expanded="'+(i===0)+'"><span class="n">0'+(i+1)+'</span><span class="q">'+f[0]+'</span><span class="plus">+</span></button><div class="faq-a"><p>'+f[1]+'</p></div></div>';
}).join("");
 $$(".faq-item",fl).forEach(function(item){
  var btn=item.querySelector("button"),ans=item.querySelector(".faq-a");
  if(item.classList.contains("open"))ans.style.maxHeight=ans.scrollHeight+"px";
  btn.addEventListener("click",function(){
   var was=item.classList.contains("open");
   $$(".faq-item",fl).forEach(function(it){it.classList.remove("open");it.querySelector(".faq-a").style.maxHeight="0";it.querySelector("button").setAttribute("aria-expanded","false")});
   if(!was){item.classList.add("open");ans.style.maxHeight=ans.scrollHeight+"px";btn.setAttribute("aria-expanded","true")}
  });
 });
}
/* reviews rotator */
var ri=0,rtimer=null,reviewExpanded=false,quoteEl=$("#review-quote"),whoEl=$("#review-who"),moreBtn=$("#review-more"),pillsEl=$("#review-pills"),barEl=$("#review-bar"),panel=$("#review-panel");
function renderReview(){
 if(!quoteEl)return;
 var full=reviews[ri],mobile=window.innerWidth<=720;
 if(mobile&&!reviewExpanded&&full.length>190){
  var cut=full.slice(0,160);cut=cut.slice(0,cut.lastIndexOf(" "));
  quoteEl.textContent=cut+"\u2026";moreBtn.hidden=false;moreBtn.textContent="Read full";moreBtn.setAttribute("aria-expanded","false");
 }else{
  quoteEl.textContent=full;
  if(mobile&&full.length>190){moreBtn.hidden=false;moreBtn.textContent="Show less";moreBtn.setAttribute("aria-expanded","true")}else moreBtn.hidden=true;
 }
}
if(pillsEl)pillsEl.innerHTML=reviews.map(function(r,i){return '<button data-i="'+i+'" aria-label="Show review '+(i+1)+' of '+reviews.length+'"></button>'}).join("");
function showReview(i){
 ri=i;reviewExpanded=false;
 if(quoteEl)quoteEl.style.opacity=0;if(whoEl)whoEl.style.opacity=0;
 setTimeout(function(){
  renderReview();
  if(whoEl)whoEl.textContent="Client review on Trustpilot";
  if(quoteEl)quoteEl.style.opacity=1;if(whoEl)whoEl.style.opacity=1;
  $$("#review-pills button").forEach(function(b,j){b.classList.toggle("on",j===i)});
 },300);
}
function reviewBar(){if(!barEl)return;barEl.style.transition="none";barEl.style.width="0";requestAnimationFrame(function(){barEl.style.transition="width 6s linear";barEl.style.width="100%"})}
function autoReview(){clearInterval(rtimer);reviewBar();rtimer=setInterval(function(){showReview((ri+1)%reviews.length);reviewBar()},6000)}
if(panel){
 showReview(0);autoReview();
 panel.addEventListener("mouseenter",function(){clearInterval(rtimer);if(barEl){var w=getComputedStyle(barEl).width;barEl.style.transition="none";barEl.style.width=w}});
 panel.addEventListener("mouseleave",function(){if(!reviewExpanded)autoReview()});
 $$("#review-pills button").forEach(function(b){b.addEventListener("click",function(){showReview(+b.dataset.i);autoReview()})});
 if(moreBtn)moreBtn.addEventListener("click",function(){reviewExpanded=!reviewExpanded;renderReview();if(reviewExpanded)clearInterval(rtimer);else autoReview()});
 window.addEventListener("resize",renderReview);
}
/* statement words light up on scroll */
var statement=$("#statement");
if(statement){
 statement.innerHTML=statement.textContent.trim().split(/\s+/).map(function(w){
  var hl=/fast|safe|grow|strategy/i.test(w)?" hl":"";
  return '<span class="w'+hl+'">'+w+"</span>";
 }).join(" ");
 var words=$$(".w",statement);
 function light(){
  var r=statement.getBoundingClientRect(),vh=window.innerHeight;
  var p=Math.min(1,Math.max(0,(vh*.88-r.top)/(r.height+vh*.35)));
  var n=Math.floor(p*words.length);
  words.forEach(function(w,i){w.classList.toggle("lit",i<n)});
 }
 window.addEventListener("scroll",light,{passive:true});light();
}
/* typewriter words */
function typewriter(el,words){
 if(!el)return;var wi=0,ci=words[0].length,del=false;
 function tick(){
  var word=words[wi];
  el.textContent=word.slice(0,ci);
  var wait=del?55:95;
  if(!del&&ci===word.length){wait=1700;del=true}
  else if(del&&ci===0){del=false;wi=(wi+1)%words.length;wait=350}
  else ci+=del?-1:1;
  setTimeout(tick,wait);
 }
 setTimeout(tick,1600);
}
typewriter($("#hero-word"),["Website","Store","App","Brand"]);
typewriter($("#cta-word"),["BUILD","DESIGN","GROW","LAUNCH"]);
})();
