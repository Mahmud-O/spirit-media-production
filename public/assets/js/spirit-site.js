/* Spirit Media Production — homepage + contact behaviour (Oct 2026). No dependencies. */
(function(){
  'use strict';
  var html=document.documentElement, KEY='spirit-lang';
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nav=document.getElementById('nav'),top=document.getElementById('totop');
  function onScroll(){var y=window.scrollY;if(nav)nav.classList.toggle('solid',y>40);if(top)top.classList.toggle('on',y>window.innerHeight*.9)}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  if(top)top.addEventListener('click',function(){scrollTo({top:0,behavior:reduce?'auto':'smooth'})});

  var burger=document.getElementById('burger'),menu=document.getElementById('menu');
  if(burger&&menu){burger.addEventListener('click',function(){var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
    menu.addEventListener('click',function(e){if(e.target.closest('a')){menu.classList.remove('open');burger.setAttribute('aria-expanded',false)}});}

  /* hero video: phones get the 720p file, reduced-motion visitors keep the still */
  var hv=document.querySelector('.hero-vid');
  if(hv&&!reduce){
    var small=Math.min(screen.width,innerWidth)<900;
    if(!small&&hv.canPlayType('video/webm; codecs="vp9"')&&hv.dataset.srcWebm){var s1=document.createElement('source');s1.src=hv.dataset.srcWebm;s1.type='video/webm';hv.appendChild(s1)}
    var s2=document.createElement('source');s2.src=small?hv.dataset.srcSm:hv.dataset.srcLg;s2.type='video/mp4';hv.appendChild(s2);
    hv.load();
    var go=function(){if(document.hidden||!hv.paused)return;var p=hv.play();if(p&&p.catch)p.catch(function(){})};
    hv.addEventListener('canplay',go);document.addEventListener('visibilitychange',go);addEventListener('pageshow',go);go();
  }

  /* showreel / film players.
     Drive's player ignores autoplay, so a click-to-inject facade costs two taps and
     shows a black frame while Drive boots. Drive embeds are therefore loaded quietly
     as they approach the screen and revealed once ready, so the visitor's first tap
     lands on the real play button. YouTube/Vimeo keep the facade and autoplay on tap. */
  /* showreel hosted on our own server: the phone's built-in player, one tap, full screen */
  document.querySelectorAll('.reel-frame[data-video-lg]').forEach(function(f){
    var v=null;
    function play(){
      if(v){var q=v.play();if(q&&q.catch)q.catch(function(){});return}
      var small=Math.min(screen.width,innerWidth)<900;
      v=document.createElement('video');
      v.src=small?f.dataset.videoSm:f.dataset.videoLg;
      v.controls=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';
      var im=f.querySelector('img');if(im)v.poster=im.currentSrc||im.src;
      v.setAttribute('aria-label','Spirit Media Production — Showreel');
      f.appendChild(v);f.classList.add('playing');
      var p=v.play();if(p&&p.catch)p.catch(function(){});
    }
    f.addEventListener('click',function(e){if(e.target.tagName!=='VIDEO')play()});
    f.addEventListener('keydown',function(e){if(e.target===f&&(e.key==='Enter'||e.key===' ')){e.preventDefault();play()}});
  });
  document.querySelectorAll('.reel-frame[data-embed]').forEach(function(f){
    var src=f.dataset.embed, drive=/drive\.google\.com/.test(src), ifr=null;
    if(drive)f.classList.add('is-drive');
    function make(auto){
      if(ifr)return ifr;
      var u=src;
      if(auto&&!drive)u+=(u.indexOf('?')<0?'?':'&')+'autoplay=1&playsinline=1&rel=0';
      ifr=document.createElement('iframe');ifr.src=u;
      ifr.allow='autoplay; fullscreen; encrypted-media; picture-in-picture';ifr.allowFullscreen=true;
      ifr.title='Spirit Media Production — Showreel';ifr.setAttribute('loading','eager');
      ifr.style.opacity='0';
      ifr.addEventListener('load',function(){ifr.style.opacity='1';f.classList.remove('loading');f.classList.add('playing')});
      f.appendChild(ifr);return ifr;
    }
    function play(){if(f.classList.contains('playing'))return;f.classList.add('loading');make(true)}
    f.addEventListener('click',play);f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();play()}});
    if(drive){
      if('IntersectionObserver' in window){
        var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();make(false)}},{rootMargin:'900px 0px'});o.observe(f);
      } else make(false);
    }
  });

  document.querySelectorAll('[data-scroll]').forEach(function(b){b.addEventListener('click',function(){var t=document.querySelector(b.dataset.scroll);if(t)t.scrollIntoView({behavior:reduce?'auto':'smooth'})})});

  var els=document.querySelectorAll('.rv, #track');
  if('IntersectionObserver' in window&&!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    els.forEach(function(el){io.observe(el)});
  } else els.forEach(function(el){el.classList.add('in')});

  /* contact form → contact.php (JSON) */
  var form=document.getElementById('contactForm');
  if(form){
    var ts=document.getElementById('f-ts');if(ts)ts.value=Date.now();
    var msg=form.querySelector('.fmsg');
    function say(t,ok){if(!msg)return;msg.textContent=t;msg.className='fmsg '+(ok?'ok':'err')}
    form.addEventListener('submit',function(e){
      e.preventDefault();var ar=html.lang==='ar';
      if(!form.checkValidity()){say(ar?'يرجى مراجعة الحقول المطلوبة.':'Please check the required fields.',false);return}
      var btn=form.querySelector('button[type=submit]');btn.disabled=true;
      var fd=new FormData(form);fd.append('lang',ar?'ar':'en');
      fetch(form.action,{method:'POST',body:fd,headers:{'Accept':'application/json'}}).then(function(r){return r.json()}).then(function(j){
        if(j.ok){form.reset();if(ts)ts.value=Date.now();say(ar?'شكرًا لك — وصلتنا رسالتك وسنعود إليك قريبًا.':'Thank you — your message has arrived. We will be in touch soon.',true)}
        else say(j.error||(ar?'تعذر الإرسال.':'Could not send.'),false)
      }).catch(function(){say(ar?'تعذر الإرسال الآن. راسلنا على info@spiritmediaproduction.com':'Could not send right now. Please email info@spiritmediaproduction.com',false)})
      .then(function(){btn.disabled=false});
    });
  }
})();
