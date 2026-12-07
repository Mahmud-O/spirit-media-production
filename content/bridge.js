/* Spirit — bridge behaviour for the older pages: back-to-top, and landing on a
   chosen Our Work section (work.html#band-full|post|support) once the page has
   rendered its sections. */
(function(){
  'use strict';
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var b=document.createElement('button');b.className='totop';b.type='button';b.setAttribute('aria-label','Back to top');
  b.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 19V6M6 12l6-6 6 6"/></svg>';document.body.appendChild(b);
  addEventListener('scroll',function(){b.classList.toggle('on',scrollY>innerHeight*.9)},{passive:true});
  b.addEventListener('click',function(){scrollTo({top:0,behavior:reduce?'auto':'smooth'})});

  function land(){
    var h=location.hash; if(!/^#band-/.test(h)) return;
    var id=h.slice(1), user=false, t0=Date.now();
    function off(){var nav=document.getElementById('nav');return nav?nav.offsetHeight:76}
    function stop(){user=true}
    addEventListener('wheel',stop,{passive:true,once:true});addEventListener('touchstart',stop,{passive:true,once:true});addEventListener('keydown',stop,{once:true});
    if(window.ResizeObserver){var w=document.getElementById('works')||document.body;var ro=new ResizeObserver(function(){if(!user&&Date.now()-t0<15000){var el=document.getElementById(id);if(el){var d=el.getBoundingClientRect().top-off();if(Math.abs(d)>3)scrollTo(0,scrollY+d+1)}}else ro.disconnect()});ro.observe(w)}
    (function tick(){
      if(user) return;
      var el=document.getElementById(id);
      if(el){var d=el.getBoundingClientRect().top-off();if(Math.abs(d)>3) scrollTo(0,scrollY+d+1)}
      /* keep it pinned while covers and stills load in and push the layout */
      if(Date.now()-t0<12000) setTimeout(tick,80);
    })();
  }
  if(document.readyState==='complete') land(); else addEventListener('load',land);
  addEventListener('hashchange',land);
  document.addEventListener('click',function(e){var a=e.target.closest('a[href^="work.html#band-"]');if(!a)return;
    if(/work(\.html)?$/.test(location.pathname)){e.preventDefault();history.replaceState(null,'',a.getAttribute('href').replace('work.html',''));land();
      var m=document.getElementById('menu');if(m&&m.classList.contains('open')){var bu=document.getElementById('burger');if(bu)bu.click()}}});

  /* ---- preview images in place (posters, stills): no downloads ---------- */
  var lb=null, list=[], at=0;
  function lbShow(i){at=(i+list.length)%list.length;var im=lb.querySelector('img');im.src=list[at];
    lb.querySelector('.lb-prev').hidden=lb.querySelector('.lb-next').hidden=list.length<2}
  function lbOpen(href,group){
    if(!lb){lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');
      lb.innerHTML='<button class="lb-x" type="button" aria-label="Close">&times;</button><button class="lb-prev" type="button" aria-label="Previous">&#8249;</button><img alt=""><button class="lb-next" type="button" aria-label="Next">&#8250;</button>';
      document.body.appendChild(lb);
      lb.addEventListener('click',function(e){
        if(e.target.closest('.lb-prev')){lbShow(at-1);return}
        if(e.target.closest('.lb-next')){lbShow(at+1);return}
        if(e.target.tagName!=='IMG')lbClose()});
      addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;
        if(e.key==='Escape')lbClose();if(e.key==='ArrowRight')lbShow(at+(document.dir==='rtl'?-1:1));if(e.key==='ArrowLeft')lbShow(at+(document.dir==='rtl'?1:-1))});
      var x0=null;lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
      lb.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50&&list.length>1)lbShow(at+(dx<0?1:-1));x0=null},{passive:true});}
    list=group?[].slice.call(document.querySelectorAll('a[data-lb="'+group+'"]')).map(function(a){return a.getAttribute('href')}):[href];
    lbShow(Math.max(0,list.indexOf(href)));lb.classList.add('on');document.documentElement.style.overflow='hidden'}
  function lbClose(){lb.classList.remove('on');document.documentElement.style.overflow='';lb.querySelector('img').removeAttribute('src')}
  document.addEventListener('click',function(e){var a=e.target.closest('a[data-lb]');if(!a)return;e.preventDefault();
    lbOpen(a.getAttribute('href'),a.getAttribute('data-lb')||'')});

  /* ---- phones: the Oldest/Newest switch sits on the page, not in the menu -- */
  function sortBar(){
    var list=document.querySelector('#band-full .works');if(!list||list.previousElementSibling&&list.previousElementSibling.classList.contains('sort-bar'))return;
    var cur=document.querySelector('.sort-o[aria-checked="true"]');var v=cur?cur.getAttribute('data-sort'):'oldest';
    var bar=document.createElement('div');bar.className='sort-bar';bar.setAttribute('role','radiogroup');
    bar.innerHTML=['oldest','newest'].map(function(k){return '<button type="button" role="radio" data-s="'+k+'" aria-checked="'+(k===v)+'">'+
      (k==='oldest'?'<span data-l="en">Oldest First</span><span data-l="ar">القديم أولاً</span>':'<span data-l="en">Newest First</span><span data-l="ar">الحديث أولاً</span>')+'</button>'}).join('');
    bar.addEventListener('click',function(e){var bt=e.target.closest('[data-s]');if(!bt)return;
      var o=document.querySelector('.sort-o[data-sort="'+bt.getAttribute('data-s')+'"]');if(o)o.click()});
    list.parentNode.insertBefore(bar,list)}
  var works=document.getElementById('works');
  if(works){sortBar();new MutationObserver(sortBar).observe(works,{childList:true})}

  /* ---- soundtrack player: load the selected Drive preview in-page --------- */
  function ostPlay(trackButton){var trackList=trackButton.closest('.ost-body');if(!trackList)return;
    var trackFrame=trackList.querySelector('.ost-track-player');if(!trackFrame)return;
    var source=trackButton.getAttribute('data-src');if(!source)return;
    var status=trackList.querySelector('.ost-status');
    trackFrame.title=trackButton.getAttribute('data-track-name')+' player';
    trackFrame.onerror=function(){if(!status)return;var lang=document.documentElement.lang==='ar'?'ar':'en';
      status.textContent=status.getAttribute('data-error-'+lang);status.classList.add('is-error')};
    trackFrame.src=source;trackFrame.hidden=false;
    trackList.querySelectorAll('.ost-has').forEach(function(trackOption){var selected=trackOption===trackButton;
      trackOption.classList.toggle('on',selected);trackOption.setAttribute('aria-current',selected?'true':'false')});
    if(status){status.textContent=document.documentElement.lang==='ar'?'المقطوعة المحددة: ':'Selected track: ';
      status.textContent+=trackButton.getAttribute('data-track-name');status.classList.remove('is-error')}}
  document.addEventListener('click',function(e){var trackButton=e.target.closest('.ost-has');if(trackButton)ostPlay(trackButton)});
})();

/* frames never crop a picture whose shape differs: show it whole over a soft blurred copy */
(function () {
  var fit = function (im) {
    var box = im.parentNode; if (!box || !im.naturalWidth) return;
    if (!box.matches('.pn-thumb,.pn-hero-in')) return;
    var b = im.getBoundingClientRect(); if (!b.width || !b.height) return;
    var d = (im.naturalWidth / im.naturalHeight) / (b.width / b.height);
    if (box.classList.contains('pn-hero-in')) { box.style.aspectRatio = im.naturalWidth + ' / ' + im.naturalHeight; return; }
    if (Math.abs(d - 1) > 0.25) { box.classList.add('fit'); box.style.setProperty('--bg', 'url("' + (im.currentSrc || im.src) + '")'); }
  };
  var shape = function (im) { if (im.naturalWidth && im.parentNode && im.parentNode.classList.contains('pn-poster')) im.style.aspectRatio = im.naturalWidth + ' / ' + im.naturalHeight; };
  document.addEventListener('load', function (e) { if (e.target.tagName === 'IMG') { shape(e.target); fit(e.target); } }, true);
  var scan = function () { document.querySelectorAll('.pn-poster > img').forEach(function (im) { if (im.complete) shape(im); }); document.querySelectorAll('.pn-thumb > img, .pn-hero-in > img').forEach(function (im) { if (im.complete) fit(im); }); };
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('load', scan);
})();
