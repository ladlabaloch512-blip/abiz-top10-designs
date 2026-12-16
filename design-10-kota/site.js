
(function(){
  // mobile drawer
  var burger=document.getElementById('burger'),drawer=document.getElementById('drawer');
  if(burger&&drawer){burger.addEventListener('click',function(){
    var open=drawer.classList.toggle('open');
    burger.setAttribute('aria-expanded',open?'true':'false');
  });drawer.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){drawer.classList.remove('open')})});}

  // reveal on scroll with stagger
  var targets=document.querySelectorAll('[data-reveal],.card,.svc-item,.faq-item,.ab-step,.ct-step,.deliver-card,.panel,.info-card,.hero-img,.wg img');
  targets.forEach(function(el,i){el.classList.add('reveal');el.style.transitionDelay=((i%4)*0.08)+'s'});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}
  })},{threshold:.1});
  targets.forEach(function(el){io.observe(el)});
  setTimeout(function(){targets.forEach(function(el){el.classList.add('in')})},6000);

  // animated counters
  document.querySelectorAll('.ab-stat b,.ab-stat .n,.ct-step .n').forEach(function(el){
    var end=parseFloat(el.textContent.replace(/[^0-9.]/g,''));
    if(!end||isNaN(end))return;
    var suffix=el.textContent.replace(/[0-9.]/g,'');
    var done=false;
    new IntersectionObserver(function(es,o){es.forEach(function(e){
      if(e.isIntersecting&&!done){done=true;o.disconnect();
        var t0=performance.now();
        (function tick(t){var p=Math.min((t-t0)/1200,1);
          el.textContent=(end%1? (end*p).toFixed(1):Math.round(end*p))+suffix;
          if(p<1)requestAnimationFrame(tick)})(t0);
      }})},{threshold:.4}).observe(el);
  });

  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach(function(item){
    var btn=item.querySelector('button');
    if(!btn)return;
    btn.addEventListener('click',function(){
      var open=item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item.open').forEach(function(o){
        o.classList.remove('open');o.querySelector('button').setAttribute('aria-expanded','false')});
      if(!open){item.classList.add('open');btn.setAttribute('aria-expanded','true')}
    });
  });

  // generic filter chips (portfolio + blog)
  function wireFilter(chipSel,cardSel,countSel,emptySel,searchSel,allLabel){
    var chips=document.querySelectorAll(chipSel),cards=document.querySelectorAll(cardSel);
    if(!chips.length||!cards.length)return;
    var search=searchSel?document.querySelector(searchSel):null;
    var count=countSel?document.querySelector(countSel):null;
    var empty=emptySel?document.querySelector(emptySel):null;
    var active=allLabel;
    function apply(){
      var q=search?search.value.trim().toLowerCase():'',shown=0;
      cards.forEach(function(c){
        var okCat=(active===allLabel||c.dataset.cat===active);
        var hay=(c.dataset.search||c.textContent).toLowerCase();
        var ok=okCat&&(!q||hay.indexOf(q)>-1);
        c.style.display=ok?'':'none';
        if(ok){shown++;c.classList.add('in')}
      });
      if(count)count.textContent=shown+(shown===1?' project':' projects')+' shown';
      if(empty)empty.style.display=shown?'none':'';
    }
    chips.forEach(function(ch){ch.addEventListener('click',function(){
      chips.forEach(function(c){c.setAttribute('aria-pressed','false');c.classList.remove('on')});
      ch.setAttribute('aria-pressed','true');ch.classList.add('on');
      active=ch.dataset.filter;apply();
    })});
    if(search)search.addEventListener('input',apply);
    apply();
  }
  wireFilter('.pf-filter','#pf-grid .pf-card, #pf-grid .card','.pf-count','.pf-empty','.pf-search input','All');
  wireFilter('.blog-chip','.blog-card','.blog-count',null,null,'All guides');

  // services preview follows hovered row
  var rows=document.querySelectorAll('.svc-item[data-preview]'),
      imgs=document.querySelectorAll('.svc-preview-img'),
      cap=document.querySelector('.svc-preview-cap');
  function setPreview(i){
    imgs.forEach(function(im,k){im.classList.toggle('is-active',k===i)});
    rows.forEach(function(r,k){r.classList.toggle('is-active',k===i)});
    if(cap&&rows[i]){var h=rows[i].querySelector('h3');if(h)cap.textContent=h.textContent}
  }
  rows.forEach(function(r,i){
    r.addEventListener('mouseenter',function(){setPreview(i)});
    r.addEventListener('focus',function(){setPreview(i)});
  });
  if(rows.length)setPreview(0);

  // pricing plan tabs
  var tabs=document.querySelectorAll('.plan-tab');
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(x){x.setAttribute('aria-pressed','false')});
    t.setAttribute('aria-pressed','true');
    var one=document.getElementById('plans-one'),mon=document.getElementById('plans-mon');
    if(one)one.style.display=t.dataset.plan==='one'?'':'none';
    if(mon)mon.style.display=t.dataset.plan==='mon'?'':'none';
  })});

  // marketing chart bars animate to data width
  document.querySelectorAll('.wc-bar').forEach(function(bar){
    var w=bar.dataset.w||bar.style.width||'70%';
    bar.style.width='0';
    new IntersectionObserver(function(es,o){es.forEach(function(e){
      if(e.isIntersecting){bar.style.width=w;o.disconnect()}})},{threshold:.3}).observe(bar);
  });
})();
