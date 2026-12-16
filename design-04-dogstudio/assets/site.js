
(function(){
"use strict";
var burger=document.querySelector('.burger'),drawer=document.querySelector('.drawer');
if(burger&&drawer){burger.addEventListener('click',function(){var o=drawer.classList.toggle('open');burger.setAttribute('aria-expanded',o);});}
/* scroll reveals */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.1});
document.querySelectorAll('[data-reveal],.reveal').forEach(function(el){io.observe(el);});
/* animated counters */
document.querySelectorAll('.ab-stat b').forEach(function(el){
 var target=parseFloat(el.textContent);if(isNaN(target))return;
 var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.disconnect();
  var t0=performance.now(),dec=(el.textContent.indexOf('.')>-1)?1:0;
  (function tick(t){var p=Math.min((t-t0)/1100,1);el.textContent=(target*(1-Math.pow(1-p,3))).toFixed(dec);if(p<1)requestAnimationFrame(tick);})(t0);
 });},{threshold:.4});cio.observe(el);
});
/* FAQ accordions (home .q and faqs page .faq-item) */
document.querySelectorAll('.q>button,.faq-item>button').forEach(function(btn){
 btn.addEventListener('click',function(){var item=btn.parentElement,was=item.classList.contains('open');
  item.parentElement.querySelectorAll('.q.open,.faq-item.open').forEach(function(o){o.classList.remove('open');var b=o.querySelector('button');if(b)b.setAttribute('aria-expanded','false');});
  if(!was){item.classList.add('open');btn.setAttribute('aria-expanded','true');}});
});
/* portfolio filter + search */
var pfCards=[].slice.call(document.querySelectorAll('.pf-card'));
if(pfCards.length){
 var filter='All',search=document.getElementById('pf-search'),count=document.querySelector('.pf-count'),empty=document.querySelector('.pf-empty');
 function applyPf(){var q=search?search.value.trim().toLowerCase():'',shown=0;
  pfCards.forEach(function(c){var ok=(filter==='All'||c.dataset.cat===filter)&&(!q||(c.dataset.search||'').indexOf(q)>-1);
   c.style.display=ok?'':'none';if(ok)shown++;});
  if(count)count.textContent='Showing '+shown+' of '+pfCards.length+' projects';
  if(empty)empty.style.display=shown?'none':'';}
 document.querySelectorAll('.pf-filter').forEach(function(b){b.addEventListener('click',function(){
  filter=b.dataset.filter;document.querySelectorAll('.pf-filter').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});applyPf();});});
 if(search)search.addEventListener('input',applyPf);applyPf();
}
/* blog filter */
var blogCards=[].slice.call(document.querySelectorAll('.blog-card'));
if(blogCards.length){
 var bcount=document.querySelector('.blog-count');
 document.querySelectorAll('.blog-chip').forEach(function(b){b.addEventListener('click',function(){
  document.querySelectorAll('.blog-chip').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b?'true':'false');});
  var f=b.dataset.filter,shown=0;
  blogCards.forEach(function(c){var ok=f==='All guides'||(c.dataset.cat||c.textContent).indexOf(f)>-1;c.hidden=!ok;if(ok)shown++;});
  if(bcount)bcount.textContent='Showing '+shown+' of '+blogCards.length+' guides';});});
}
/* pricing tabs */
document.querySelectorAll('.plan-tab').forEach(function(b){b.addEventListener('click',function(){
 document.querySelectorAll('.plan-tab').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
 var one=document.getElementById('plans-one'),mon=document.getElementById('plans-mon');
 if(one)one.style.display=b.dataset.plan==='one'?'':'none';
 if(mon)mon.style.display=b.dataset.plan==='mon'?'':'none';});});
/* services preview follows hover / focus */
var svcItems=document.querySelectorAll('.svc-item[data-preview]'),svcImgs=document.querySelectorAll('.svc-preview-img'),svcCap=document.querySelector('.svc-preview-cap');
svcItems.forEach(function(item){function show(){var i=+item.dataset.preview;
 svcImgs.forEach(function(img,j){img.classList.toggle('is-active',j===i);});
 if(svcCap&&svcImgs[i])svcCap.textContent=svcImgs[i].alt.replace(' preview','');}
 item.addEventListener('mouseenter',show);item.addEventListener('focus',show);});
/* contact form: compose WhatsApp or email, nothing sent from page */
var form=document.getElementById('contact-form');
if(form){form.addEventListener('submit',function(ev){ev.preventDefault();
 var d=new FormData(form);
 var lines=['Hello ABIZ Global Services,','',
  'Name: '+(d.get('name')||''),'Email: '+(d.get('email')||''),'Mobile: '+(d.get('mobile')||''),
  'Project type: '+(d.get('type')||''),'Budget: '+(d.get('budget')||'Not sure yet'),
  'Timeline: '+(d.get('timeline')||'Not sure yet'),'','Project details:',(d.get('details')||'')];
 var msg=lines.join('\n');
 if(d.get('channel')==='Email'){window.location.href='mailto:contact@abizglobalservices.com?subject='+encodeURIComponent('New project enquiry')+'&body='+encodeURIComponent(msg);}
 else{window.open('https://wa.me/923185802098?text='+encodeURIComponent(msg),'_blank');}
});}
/* 404 search */
var nfForm=document.getElementById('nf-form');
if(nfForm){var PAGES=[["Home", "./", "website store app"], ["404.Html", "404.html", ""], ["About", "about/", ""], ["All In One Marketing Tool", "all-in-one-marketing-tool/", "software outreach scraper"], ["Blog - AI Automation Cost", "blog/ai-automation-cost/", "guides articles cost"], ["Blog - Ecommerce Website Cost Pakistan", "blog/ecommerce-website-cost-pakistan/", "guides articles cost"], ["Blog - Freelancer Vs Agency Pakistan", "blog/freelancer-vs-agency-pakistan/", "guides articles cost"], ["Blog - Hire Web Agency Pakistan", "blog/hire-web-agency-pakistan/", "guides articles cost"], ["Blog", "blog/", "guides articles cost"], ["Blog - Logo Design Cost Pakistan", "blog/logo-design-cost-pakistan/", "guides articles cost"], ["Blog - SEO Company Red Flags Pakistan", "blog/seo-company-red-flags-pakistan/", "guides articles cost"], ["Blog - SEO Cost Pakistan", "blog/seo-cost-pakistan/", "guides articles cost"], ["Blog - Website Cost Pakistan", "blog/website-cost-pakistan/", "guides articles cost"], ["Blog - What Is AI Automation", "blog/what-is-ai-automation/", "guides articles cost"], ["Blog - Whatsapp Chatbot Pakistan", "blog/whatsapp-chatbot-pakistan/", "guides articles cost"], ["Blog - Wordpress Vs Custom Website", "blog/wordpress-vs-custom-website/", "guides articles cost"], ["Contact", "contact/", "quote whatsapp email hire"], ["FAQs", "faqs/", "questions pricing cost"], ["Portfolio - Accountinglodge Com", "portfolio/accountinglodge-com/", "work projects"], ["Portfolio - Ahsannazgroupstickets Com", "portfolio/ahsannazgroupstickets-com/", "work projects"], ["Portfolio - Alkafire Com", "portfolio/alkafire-com/", "work projects"], ["Portfolio - Bashirunitedtechnologies Com", "portfolio/bashirunitedtechnologies-com/", "work projects"], ["Portfolio - Blueseagt Co", "portfolio/blueseagt-co/", "work projects"], ["Portfolio - Brixarchstudio Com", "portfolio/brixarchstudio-com/", "work projects"], ["Portfolio - Counsellingplus1 Com", "portfolio/counsellingplus1-com/", "work projects"], ["Portfolio - Dastakdo Com", "portfolio/dastakdo-com/", "work projects"], ["Portfolio - Dativopk Com", "portfolio/dativopk-com/", "work projects"], ["Portfolio - Dclinics Org", "portfolio/dclinics-org/", "work projects"], ["Portfolio - Giggleandgadgets Com", "portfolio/giggleandgadgets-com/", "work projects"], ["Portfolio - Hadiapaintstudio Com", "portfolio/hadiapaintstudio-com/", "work projects"], ["Portfolio", "portfolio/", "work projects"], ["Portfolio - Iqramentalhealth Com", "portfolio/iqramentalhealth-com/", "work projects"], ["Portfolio - Kamsons2 Com", "portfolio/kamsons2-com/", "work projects"], ["Portfolio - Karachi Jewellers Com", "portfolio/karachi-jewellers-com/", "work projects"], ["Portfolio - Maryamimpexindustry Com", "portfolio/maryamimpexindustry-com/", "work projects"], ["Portfolio - Nasharnews Com", "portfolio/nasharnews-com/", "work projects"], ["Portfolio - Nutricalfoods Com", "portfolio/nutricalfoods-com/", "work projects"], ["Portfolio - Peacewayrehabilitationcenter Com", "portfolio/peacewayrehabilitationcenter-com/", "work projects"], ["Portfolio - Reviverevivalofchange Com", "portfolio/reviverevivalofchange-com/", "work projects"], ["Portfolio - Saacofragrances Com", "portfolio/saacofragrances-com/", "work projects"], ["Portfolio - Singlersports Com", "portfolio/singlersports-com/", "work projects"], ["Portfolio - Skylinksspc Com", "portfolio/skylinksspc-com/", "work projects"], ["Portfolio - Thesolidbooks Com", "portfolio/thesolidbooks-com/", "work projects"], ["Portfolio - Velzosports Com", "portfolio/velzosports-com/", "work projects"], ["Portfolio - Verone Online", "portfolio/verone-online/", "work projects"], ["Portfolio - Vertexpowersolution Com", "portfolio/vertexpowersolution-com/", "work projects"], ["Portfolio - Winwearathletics Com", "portfolio/winwearathletics-com/", "work projects"], ["Portfolio - Zynveros Com", "portfolio/zynveros-com/", "work projects"], ["Privacy Policy", "privacy-policy/", ""], ["Refund Cancellation Policy", "refund-cancellation-policy/", ""], ["Services - AI Automation", "services/ai-automation/", "pricing packages cost plans"], ["Services - Brand Identity Design", "services/brand-identity-design/", "pricing packages cost plans"], ["Services - Custom Web Development", "services/custom-web-development/", "pricing packages cost plans"], ["Services", "services/", "pricing packages cost plans"], ["Services - SEO Growth", "services/seo-growth/", "pricing packages cost plans"], ["Services - Social Media Marketing", "services/social-media-marketing/", "pricing packages cost plans"], ["Services - Software App Development", "services/software-app-development/", "pricing packages cost plans"], ["Team - Ceo", "team/ceo/", "people founders"], ["Team - Cto", "team/cto/", "people founders"], ["Team - Developer", "team/developer/", "people founders"], ["Team - Full Stack Developer", "team/full-stack-developer/", "people founders"], ["Team", "team/", "people founders"], ["Team - Marketing Strategist", "team/marketing-strategist/", "people founders"], ["Team - Multimedia Specialist", "team/multimedia-specialist/", "people founders"], ["Team - SEO Strategist", "team/seo-strategist/", "people founders"], ["Team - Voice Over Artist", "team/voice-over-artist/", "people founders"], ["Terms Of Service", "terms-of-service/", ""], ["Terms Of Use", "terms-of-use/", ""]];
 function nfSearch(q){q=q.trim().toLowerCase();var ul=document.getElementById('nf-results');ul.innerHTML='';
  if(!q)return;
  PAGES.filter(function(p){return (p[0]+' '+(p[2]||'')).toLowerCase().indexOf(q)>-1;}).slice(0,8).forEach(function(p){
   var li=document.createElement('li'),a=document.createElement('a');a.href=p[1];a.textContent=p[0];li.appendChild(a);ul.appendChild(li);});
  if(!ul.children.length){var li=document.createElement('li');li.textContent='No pages matched. Try pricing, portfolio or contact.';ul.appendChild(li);}}
 nfForm.addEventListener('submit',function(ev){ev.preventDefault();nfSearch(document.getElementById('nf-input').value);});
 document.getElementById('nf-input').addEventListener('input',function(){nfSearch(this.value);});
}
/* Design 03 arch scene parallax */
var scene=document.querySelector('.scene');
if(scene){var px=0,py=0;
 function paint(){scene.querySelectorAll('[data-depth]').forEach(function(el){var d=+el.dataset.depth;
  el.style.transform='translate3d('+(px*d)+'px,'+(py*d)+'px,0)';});}
 scene.addEventListener('mousemove',function(e){var r=scene.getBoundingClientRect();
  px=((e.clientX-r.left)/r.width-.5)*-36;py=((e.clientY-r.top)/r.height-.5)*-22;paint();});
 scene.addEventListener('mouseleave',function(){px=0;py=0;paint();});
 window.addEventListener('scroll',function(){var s=Math.min(window.scrollY,700);
  var st=scene.querySelector('.stairs');if(st)st.style.marginBottom=(s*0.03)+'px';},{passive:true});
}
/* Design 04 flat solid mascot */
var cv=document.getElementById('mascot');
if(cv){var ctx=cv.getContext('2d'),mx=0,my=0,tx=0,ty=0;
 function resize(){var r=cv.parentElement.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2);
  cv.width=r.width*d;cv.height=r.height*d;ctx.setTransform(d,0,0,d,0,0);}
 resize();window.addEventListener('resize',resize);
 window.addEventListener('mousemove',function(e){tx=(e.clientX/window.innerWidth-.5)*2;ty=(e.clientY/window.innerHeight-.5)*2;});
 (function draw(t){var w=cv.parentElement.clientWidth,h=cv.parentElement.clientHeight;
  ctx.clearRect(0,0,w,h);mx+=(tx-mx)*.06;my+=(ty-my)*.06;
  var cx=w/2+mx*26,cy=h/2-14+Math.sin(t*.0016)*16+my*14,R=Math.min(w,h)*.34;
  var rot=Math.sin(t*.00045)*.34+mx*.42,tilt=.34+my*.3;
  ctx.beginPath();ctx.ellipse(cx,h*.9,R*.95,26,0,0,Math.PI*2);ctx.fillStyle='#12325A';ctx.fill();
  function pt(a,depth){var x=Math.cos(a)*R,y=Math.sin(a)*R;
   return [cx+x+depth*.55,cy+y*Math.cos(tilt)-depth*Math.sin(tilt)-depth*.3];}
  var angs=[-Math.PI/2,Math.PI/6,Math.PI*5/6].map(function(a){return a+rot;});
  var F=angs.map(function(a){return pt(a,0);}),B=angs.map(function(a){return pt(a,R*.44);});
  function face(pts,fill){ctx.beginPath();pts.forEach(function(p,i){i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});
   ctx.closePath();ctx.fillStyle=fill;ctx.fill();}
  face([B[0],B[1],B[2]],'#E1EAF2');face([F[1],B[1],B[2],F[2]],'#0A1F3C');
  face([F[0],B[0],B[1],F[1]],'#FFFFFF');face([F[2],B[2],B[0],F[0]],'#B9CFE2');
  face(F,'#19C2E6');
  var c=[(F[0][0]+F[1][0]+F[2][0])/3,(F[0][1]+F[1][1]+F[2][1])/3+8];
  var inner=F.map(function(p){return [c[0]+(p[0]-c[0])*.46,c[1]+(p[1]-c[1])*.46];});
  ctx.beginPath();inner.forEach(function(p,i){i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});
  ctx.closePath();ctx.fillStyle='#0A1F3C';ctx.fill();
  var ex=c[0]+mx*10,ey=c[1]-6+my*8;
  ctx.beginPath();ctx.arc(ex,ey,R*.13,0,Math.PI*2);ctx.fillStyle='#FFFFFF';ctx.fill();
  ctx.beginPath();ctx.arc(ex+mx*9,ey+my*7,R*.062,0,Math.PI*2);ctx.fillStyle='#0A1F3C';ctx.fill();
  ctx.beginPath();ctx.arc(ex+mx*9-4,ey+my*7-5,R*.022,0,Math.PI*2);ctx.fillStyle='#FFFFFF';ctx.fill();
  var sat=['#19C2E6','#FFFFFF','#E1EAF2'];
  for(var i=0;i<3;i++){var a=t*.0009+i*(Math.PI*2/3);
   ctx.beginPath();ctx.arc(cx+Math.cos(a)*R*1.45,cy+Math.sin(a)*R*.62,7-i*1.4,0,Math.PI*2);
   ctx.fillStyle=sat[i];ctx.fill();}
  requestAnimationFrame(draw);})(0);
}
})();
