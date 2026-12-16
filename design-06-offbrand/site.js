
(function(){
"use strict";
/* mobile drawer */
var burger=document.getElementById('burger'),drawer=document.getElementById('drawer');
if(burger&&drawer){burger.addEventListener('click',function(){
  var open=drawer.classList.toggle('open');
  burger.setAttribute('aria-expanded',open?'true':'false');});
  drawer.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){
    drawer.classList.remove('open');burger.setAttribute('aria-expanded','false');});});}
/* scroll reveals */
var io=new IntersectionObserver(function(es){es.forEach(function(e){
  if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.1});
document.querySelectorAll('[data-reveal],.reveal').forEach(function(el){io.observe(el);});
/* animated counters */
document.querySelectorAll('[data-count]').forEach(function(el){
  var target=parseFloat(el.getAttribute('data-count')),dec=String(el.getAttribute('data-count')).indexOf('.')>-1;
  var cio=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;cio.disconnect();
    var t0=null;function step(ts){if(!t0)t0=ts;var p=Math.min((ts-t0)/1200,1);
      var v=target*(1-Math.pow(1-p,3));
      el.textContent=dec?v.toFixed(1):String(Math.round(v));
      if(p<1)requestAnimationFrame(step);else el.textContent=el.getAttribute('data-count');}
    requestAnimationFrame(step);});},{threshold:.4});
  cio.observe(el);});
/* FAQ accordion */
document.querySelectorAll('.faq-item').forEach(function(item){
  var btn=item.querySelector('button');if(!btn)return;
  btn.addEventListener('click',function(){
    var open=item.classList.toggle('open');
    btn.setAttribute('aria-expanded',open?'true':'false');
    var plus=item.querySelector('.plus');if(plus)plus.textContent=open?'\u2212':'+';});});
/* portfolio + blog filters and search */
function wireFilter(btnSel,cardSel,searchId){
  var btns=document.querySelectorAll(btnSel),cards=document.querySelectorAll(cardSel);
  if(!btns.length||!cards.length)return;
  var current=btns[0].getAttribute('data-filter'),query='';
  var search=searchId?document.getElementById(searchId):null;
  var empty=document.querySelector('.pf-empty');
  function apply(){var shown=0;
    cards.forEach(function(c){
      var cat=c.getAttribute('data-cat')||'';
      var hay=(c.getAttribute('data-search')||c.textContent).toLowerCase();
      var ok=(current==='All'||current==='All guides'||cat===current)&&
             (!query||hay.indexOf(query)>-1);
      c.style.display=ok?'':'none';if(ok)shown++;});
    if(empty)empty.style.display=shown?'none':'block';}
  btns.forEach(function(b){b.addEventListener('click',function(){
    btns.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false');});
    b.classList.add('on');b.setAttribute('aria-pressed','true');
    current=b.getAttribute('data-filter');apply();});});
  if(search)search.addEventListener('input',function(){
    query=search.value.trim().toLowerCase();apply();});
  apply();}
wireFilter('.pf-filter','.pf-card','pf-search');
wireFilter('.blog-chip','.blog-card',null);
/* services pricing tabs */
document.querySelectorAll('.plan-tab').forEach(function(tab){
  tab.addEventListener('click',function(){
    document.querySelectorAll('.plan-tab').forEach(function(x){
      x.classList.remove('on');x.setAttribute('aria-pressed','false');});
    tab.classList.add('on');tab.setAttribute('aria-pressed','true');
    var one=document.getElementById('plans-one'),mon=document.getElementById('plans-mon');
    if(one)one.style.display=tab.getAttribute('data-plan')==='one'?'':'none';
    if(mon)mon.style.display=tab.getAttribute('data-plan')==='mon'?'grid':'none';});});
/* services preview swap on hover/focus */
var previews=document.querySelectorAll('.svc-preview-img');
var cap=document.getElementById('svc-preview-cap');
document.querySelectorAll('.svc-item[data-preview]').forEach(function(item){
  function show(){var i=parseInt(item.getAttribute('data-preview'),10);
    previews.forEach(function(p,j){p.classList.toggle('is-active',j===i);});
    if(cap){var h=item.querySelector('h3');if(h)cap.textContent=h.textContent;}}
  item.addEventListener('mouseenter',show);item.addEventListener('focus',show);});
/* contact form: send via WhatsApp or email, as picked */
var form=document.getElementById('contact-form');
if(form)form.addEventListener('submit',function(ev){
  ev.preventDefault();
  var d=new FormData(form);
  var lines=['New project enquiry from the ABIZ website','',
    'Name: '+(d.get('name')||''),'Email: '+(d.get('email')||''),
    'Mobile: '+(d.get('mobile')||''),'Project type: '+(d.get('type')||''),
    'Budget: '+(d.get('budget')||'Not given'),'Timeline: '+(d.get('timeline')||'Not given'),
    '','Details:',''+(d.get('details')||'')];
  var text=encodeURIComponent(lines.join('\n'));
  if(d.get('channel')==='Email'){
    window.location.href='mailto:contact@abizglobalservices.com?subject='+
      encodeURIComponent('New project enquiry')+'&body='+text;
  }else{
    window.open('https://wa.me/923185802098?text='+text,'_blank','noopener');
  }});
/* 404 search */
var nf=document.getElementById('nf-form');
if(nf){
  var pages=[['Home',''],['Services','services/'],['Custom Web Development','services/custom-web-development/'],
    ['Brand Identity Design','services/brand-identity-design/'],['AI and Automation','services/ai-automation/'],
    ['SEO and Growth','services/seo-growth/'],['Social Media Marketing','services/social-media-marketing/'],
    ['Software and App Development','services/software-app-development/'],['About Us','about/'],
    ['Our Team','team/'],['Portfolio','portfolio/'],['Blog','blog/'],['FAQs','faqs/'],
    ['Contact','contact/'],['Marketing Tool','all-in-one-marketing-tool/'],
    ['Privacy Policy','privacy-policy/'],['Terms of Service','terms-of-service/']];
  var base=window.location.pathname.replace(/404\.html$/,'');
  var input=nf.querySelector('.nf-input'),results=document.getElementById('nf-results');
  function render(q){if(!results)return;results.innerHTML='';
    pages.filter(function(p){return !q||p[0].toLowerCase().indexOf(q)>-1;})
      .slice(0,6).forEach(function(p){
        var a=document.createElement('a');a.textContent=p[0];
        a.href=base+p[1];results.appendChild(a);});}
  if(input)input.addEventListener('input',function(){render(input.value.trim().toLowerCase());});
  nf.addEventListener('submit',function(ev){ev.preventDefault();
    var first=results&&results.querySelector('a');if(first)window.location.href=first.href;});
  render('');}
/* hero canvas: solid flat shapes only, full motion kept */
var cv=document.getElementById('heroCanvas');
if(cv){
  var ctx=cv.getContext('2d'),W=0,H=0,t=0;
  var dpr=Math.min(window.devicePixelRatio||1,2);
  var mouse={x:-9999,y:-9999},par={x:.5,y:.5},cur={x:.5,y:.5};
  function resize(){var r=cv.parentElement.getBoundingClientRect();W=r.width;H=r.height;
    cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
  resize();window.addEventListener('resize',resize);
  cv.parentElement.addEventListener('pointermove',function(e){
    var r=cv.getBoundingClientRect();
    mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;
    par.x=mouse.x/r.width;par.y=mouse.y/r.height;});
  cv.parentElement.addEventListener('pointerleave',function(){mouse.x=-9999;mouse.y=-9999;});
  var frags=[];for(var i=0;i<34;i++){
    frags.push({th:Math.acos(1-2*(i+.5)/34),ph:i*2.39996,size:15+((i*37)%26),
      rot:i*1.7,ox:0,oy:0,vx:0,vy:0,seed:i*.83});}
  function blobPath(cx,cy,R,phase){ctx.beginPath();var N=90;
    for(var i=0;i<=N;i++){var a=i/N*Math.PI*2;
      var wob=1+.13*Math.sin(a*3+phase)+.09*Math.sin(a*5-phase*1.4)+.05*Math.cos(a*2+phase*.7);
      var x=cx+Math.cos(a)*R*wob,y=cy+Math.sin(a)*R*wob*.96;
      if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
    ctx.closePath();}
  function drawNoomo(){
    var mobile=W<820,cx=mobile?W*.95:W*.78,cy=mobile?H*.10:H*.50;
    var R=Math.min(W,H)*(mobile?.22:.31);
    ctx.fillStyle='#FFFFFF';ctx.beginPath();ctx.arc(cx,cy,R*1.22,0,7);ctx.fill();
    ctx.fillStyle='#19C2E6';ctx.beginPath();ctx.arc(cx+R*.78,cy-R*.86,R*.17,0,7);ctx.fill();
    ctx.fillStyle='#0A1F3C';ctx.beginPath();ctx.arc(cx-R*1.02,cy+R*.82,13,0,7);ctx.fill();
    ctx.fillStyle='#19C2E6';ctx.beginPath();ctx.arc(cx-R*1.14,cy-R*.55,8,0,7);ctx.fill();
    var pts=frags.map(function(s){
      var ph=s.ph+t*.55;
      var x=Math.sin(s.th)*Math.cos(ph),y=Math.cos(s.th),z=Math.sin(s.th)*Math.sin(ph);
      var breathe=1+Math.sin(t*2+s.seed)*.035;
      var px=cx+x*R*breathe,py=cy+y*R*.96*breathe;
      var dx=px+s.ox-mouse.x,dy=py+s.oy-mouse.y,d=Math.hypot(dx,dy);
      if(d<150&&d>.1){var f=(150-d)/150*2.6;s.vx+=dx/d*f;s.vy+=dy/d*f;}
      s.vx+=-s.ox*.045;s.vy+=-s.oy*.045;s.vx*=.90;s.vy*=.90;s.ox+=s.vx;s.oy+=s.vy;
      return{s:s,px:px+s.ox,py:py+s.oy,z:z,scale:.55+(z+1)*.42};
    }).sort(function(a,b){return a.z-b.z;});
    pts.forEach(function(o,idx){
      var sz=o.s.size*o.scale*(R/300+.55);
      var rot=o.s.rot+t*(.25+((o.s.seed*10)%5)*.06),fill;
      if(o.z<-.25)fill=idx%2?'#C9D6E8':'#E6EBF1';
      else if(o.z<.35)fill=idx%2?'#7FCBE4':'#19C2E6';
      else fill=idx%2?'#0A1F3C':'#19C2E6';
      ctx.save();ctx.translate(o.px,o.py);ctx.rotate(rot);ctx.fillStyle=fill;
      ctx.beginPath();
      ctx.moveTo(-sz*.7,-sz*.25);ctx.lineTo(-sz*.1,-sz*.75);ctx.lineTo(sz*.75,-sz*.35);
      ctx.lineTo(sz*.45,sz*.55);ctx.lineTo(-sz*.35,sz*.7);ctx.closePath();ctx.fill();
      ctx.restore();});}
  function drawOffbrand(){
    cur.x+=(par.x-cur.x)*.045;cur.y+=(par.y-cur.y)*.045;
    var mobile=W<860;
    var cx=W*(mobile?.86:.81)+(cur.x-.5)*46,cy=H*(mobile?.24:.44)+(cur.y-.5)*36;
    var R=Math.min(W,H)*(mobile?.29:.30);
    var dotCols=['#19C2E6','#0A1F3C','#C9D6E8'];
    for(var i=0;i<12;i++){var a=t*.35+i*(Math.PI*2/12);
      ctx.fillStyle=dotCols[i%3];ctx.beginPath();
      ctx.arc(cx+Math.cos(a)*R*1.58,cy+Math.sin(a)*R*1.04,i%3===0?8:6,0,7);ctx.fill();}
    blobPath(cx+R*.20,cy-R*.16,R*.94,t*1.6+1.4);ctx.fillStyle='#0A1F3C';ctx.fill();
    blobPath(cx,cy,R,t*1.6);ctx.fillStyle='#19C2E6';ctx.fill();
    ctx.fillStyle='#0A1F3C';ctx.beginPath();
    ctx.arc(cx+R*.40+Math.sin(t*1.3)*R*.07,cy-R*.36+Math.cos(t*1.1)*R*.07,R*.20,0,7);ctx.fill();
    ctx.fillStyle='#FFFFFF';ctx.beginPath();ctx.arc(cx+R*.42,cy+R*.44,11,0,7);ctx.fill();
    var fragCols=['#19C2E6','#0A1F3C','#C9D6E8','#19C2E6','#0A1F3C','#E6EBF1','#19C2E6'];
    for(var j=0;j<7;j++){var a2=t*(.5+j*.07)+j*.95;
      var fx=cx+Math.cos(a2)*R*1.45,fy=cy+Math.sin(a2)*R*.92-10,sz=13+((j*23)%22);
      ctx.save();ctx.translate(fx,fy);ctx.rotate(a2*1.4);ctx.fillStyle=fragCols[j];
      ctx.beginPath();ctx.moveTo(-sz*.7,sz*.4);ctx.lineTo(0,-sz*.8);
      ctx.lineTo(sz*.75,sz*.35);ctx.lineTo(sz*.1,sz*.7);ctx.closePath();ctx.fill();
      ctx.restore();}}
  var variant=cv.getAttribute('data-variant');
  (function loop(){t+=.007;ctx.clearRect(0,0,W,H);
    if(variant==='offbrand')drawOffbrand();else drawNoomo();
    requestAnimationFrame(loop);})();}
})();
