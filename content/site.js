/* SPIRIT MEDIA PRODUCTION — behaviour. No dependencies. */
(function () {
  'use strict';

  var KEY = 'spirit-lang', root = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------ language ------------------------------
  /* In the Next.js build the locale is a route (/en, /ar) and <html lang dir>
  /* is rendered server-side, so the renderers below just read it. */
  function L() { return document.documentElement.getAttribute('lang') === 'ar' ? 'ar' : 'en'; }

  /* ------------------------------------------------------------- chrome -- */
  var nav = document.getElementById('nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('stuck', window.scrollY > 40); };
    onScroll(); addEventListener('scroll', onScroll, { passive: true });
  }

  var burger = document.getElementById('burger'), menu = document.getElementById('menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        menu.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
    addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) { burger.click(); burger.focus(); }
    });
  }

  document.querySelectorAll('[data-scroll]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = document.querySelector(b.getAttribute('data-scroll'));
      if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  });

  /* ------------------------------------------------------------ reveals -- */
  function watch(nodes) {
    if (!('IntersectionObserver' in window) || reduce) {
      nodes.forEach(function (n) { n.classList.add('in'); }); return;
    }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: .06 });
    nodes.forEach(function (n) { io.observe(n); });
  }
  watch([].slice.call(document.querySelectorAll('.rv')));

  /* ----------------------------------------------------------- parallax -- */
  var par = [].slice.call(document.querySelectorAll('[data-parallax]'));
  if (par.length && !reduce) {
    var ticking = false;
    var run = function () {
      var vh = innerHeight;
      par.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var k = parseFloat(el.getAttribute('data-parallax')) || .08;
        var mid = r.top + r.height / 2 - vh / 2;
        var img = el.querySelector('img') || el;
        img.style.transform = 'translate3d(0,' + (-mid * k).toFixed(1) + 'px,0) scale(' + (1 + k * 1.6) + ')';
      });
      ticking = false;
    };
    addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(run); }
    }, { passive: true });
    addEventListener('resize', run, { passive: true });
    run();
  }

  /* ------------------------------------------------- background clips --- */
  /* Only loaded on a wide screen, when motion is welcome and the connection
     is not metered. Everywhere else the still poster is the whole story, so
     phones never pay for a megabyte of video. */
  function backgroundClips() {
    var holders = [].slice.call(document.querySelectorAll('[data-video]'));
    if (!holders.length) return;

    var conn = navigator.connection || {};
    var slow = conn.saveData === true || /^(slow-)?2g$/.test(conn.effectiveType || '');
    var ok = !reduce && !slow;   /* phones get the clip too — no cover anywhere */

    holders.forEach(function (box) {
      var mp4s  = (box.getAttribute('data-video') || '').split(',').filter(Boolean);
      var webms = (box.getAttribute('data-video-webm') || '').split(',').filter(Boolean);
      var still = box.getAttribute('data-poster');

      function fallback() {
        if (!still || box.querySelector('img')) return;
        var im = document.createElement('img');
        im.src = still; im.alt = ''; im.decoding = 'async'; im.loading = 'lazy';
        box.insertBefore(im, box.firstChild);
      }
      if (!ok) { fallback(); return; }

      var vids = null, at = 0, dead = false, built = false;

      function show(i) {
        if (!vids) return;
        vids.forEach(function (v, k) { v.classList.toggle('on', k === i); });
      }
      function start(i) {
        if (!vids || dead) return;
        var v = vids[i];
        if (!v) return;
        var q = v.play();
        if (q && q.catch) q.catch(function () {});
      }
      function pauseAll() {
        if (vids) vids.forEach(function (v) { v.pause(); });
      }

      function build(i, eager) {
        var v = document.createElement('video');
        if (webms[i]) {
          var sw = document.createElement('source');
          sw.src = webms[i]; sw.type = 'video/webm'; v.appendChild(sw);
        }
        var sm = document.createElement('source');
        sm.src = mp4s[i]; sm.type = 'video/mp4'; v.appendChild(sm);
        v.muted = true; v.defaultMuted = true;
        v.playsInline = true; v.setAttribute('playsinline', '');
        v.setAttribute('aria-hidden', 'true');
        v.tabIndex = -1;
        v.loop = mp4s.length === 1;
        v.preload = eager ? 'auto' : 'none';
        return v;
      }

      function boot() {
        if (built) return;
        built = true;

        vids = mp4s.map(function (_, i) { return build(i, i === 0); });
        vids.forEach(function (v) { box.appendChild(v); });

        vids.forEach(function (v, i) {
          v.addEventListener('playing', function () { if (!dead) show(i); });
          v.addEventListener('canplay', function () { if (!dead && i === at) show(i); });

          /* wake the next clip shortly before the hand-off */
          v.addEventListener('timeupdate', function () {
            if (vids.length < 2 || !v.duration) return;
            if (v.duration - v.currentTime < 2.2) {
              var nx = vids[(i + 1) % vids.length];
              if (nx.preload === 'none') { nx.preload = 'auto'; nx.load(); }
            }
          });

          v.addEventListener('ended', function () {
            if (vids.length < 2) return;
            at = (i + 1) % vids.length;
            vids[at].currentTime = 0;
            start(at);
            show(at);
            setTimeout(function () { v.pause(); v.currentTime = 0; }, 1400);
          });

          v.addEventListener('error', function () {
            if (vids.length === 1) {
              dead = true;
              if (v.parentNode) v.parentNode.removeChild(v);
              fallback();
            }
          });
        });

        start(0);
      }

      if ('IntersectionObserver' in window) {
        /* build only once it is within a screen of the viewport */
        new IntersectionObserver(function (en, o) {
          if (en[0].isIntersecting) { boot(); o.disconnect(); }
        }, { rootMargin: '400px' }).observe(box);

        /* and stop decoding whenever it is off screen */
        new IntersectionObserver(function (en) {
          en.forEach(function (x) {
            if (dead || !vids) return;
            if (x.isIntersecting) start(at); else pauseAll();
          });
        }, { threshold: .01 }).observe(box);
      } else {
        boot();
      }
    });
  }

  /* Start straight away — the clips are small and the hero should move at once. */
  backgroundClips();

  /* ------------------------------------------------------ video facades -- */
  /* Film players. Drive's player ignores autoplay, so a click-to-inject facade
     meant two taps and a black frame while Drive booted (worst on phones). Drive
     embeds now load quietly as they come near the screen and are revealed once
     ready, so the first tap lands on the real play button. YouTube and Vimeo keep
     the still and start playing on the first tap. */
  function wire(box) {
    if (box.dataset.wired) return;
    box.dataset.wired = '1';
    var src = box.getAttribute('data-embed') || '';
    var drive = /drive\.google\.com/.test(src);
    if (drive) box.classList.add('is-drive');
    var f = null;
    var reveal = function () {
      if (!f) return;
      f.style.opacity = '1';
      f.style.pointerEvents = 'auto';
      box.classList.remove('loading');
      box.classList.add('live');
      box.querySelectorAll('video').forEach(function (bg) {
        bg.pause(); bg.innerHTML = ''; bg.removeAttribute('src'); bg.load();
      });
    };
    var make = function (auto) {
      if (f) return;
      var u = src;
      if (auto && !drive) u += (u.indexOf('?') < 0 ? '?' : '&') + 'autoplay=1&playsinline=1&rel=0';
      f = document.createElement('iframe');
      f.src = u;
      f.title = box.getAttribute('data-embed-title') || 'Video player';
      f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
      f.allowFullscreen = true;
      f.style.opacity = '0';
      f.style.pointerEvents = 'none';
      f.style.transition = 'opacity .45s cubic-bezier(.4,0,.2,1)';
      f.addEventListener('load', reveal);
      box.appendChild(f);
    };
    var go = function () {
      if (box.classList.contains('live')) return;
      box.classList.add('loading');
      var pl = box.querySelector('.play');
      if (pl && !pl.querySelector('.spin')) { var sp = document.createElement('span'); sp.className = 'spin'; pl.appendChild(sp); }
      make(true);
      if (drive) setTimeout(reveal, 2500);
    };
    box.addEventListener('click', go);
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
    });

    if (drive || box.getAttribute('data-embed-auto')) {
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es, ob) {
          if (es[0].isIntersecting) { ob.disconnect(); make(false); }
        }, { rootMargin: '900px 0px' });
        io.observe(box);
      } else {
        make(false);
      }
    }
  }
  document.querySelectorAll('[data-embed]').forEach(wire);

  /* --------------------------------------------------- services index --- */
  var index = document.getElementById('index'), view = document.getElementById('idxView');
  if (index && view) {
    var rows = [].slice.call(index.querySelectorAll('.idx'));
    var vN = view.querySelector('.idx-n'), vT = view.querySelector('.idx-t');
    var vA = view.querySelector('#idxArt');

    /* Preload each service still once so the cross-fade never shows a gap. */
    rows.forEach(function (r) {
      var src = r.getAttribute('data-svc');
      if (src) { var im = new Image(); im.src = src; }
    });

    var swapTo = function (n, t, src) {
      if (!vN || !vT) return;
      if (vN.textContent === n && vT.textContent === t) return;
      view.classList.add('swap');
      setTimeout(function () {
        vN.textContent = n; vT.textContent = t;
        if (vA && src && vA.getAttribute('src') !== src) vA.setAttribute('src', src);
        view.classList.remove('swap');
      }, 220);
    };
    var pick = function (r) {
      var n = (r.querySelector('.n') || {}).textContent || '';
      var t = r.querySelector('.t [data-l="' + L() + '"]') || r.querySelector('.t');
      swapTo(n.trim(), (t ? t.textContent : '').trim(), r.getAttribute('data-svc'));
    };
    rows.forEach(function (r) {
      r.addEventListener('mouseenter', function () { pick(r); });
      r.addEventListener('focus', function () { pick(r); });
    });
    if (rows.length) pick(rows[0]);
    document.addEventListener('langchange', function () { if (rows.length) pick(rows[0]); });
  }

  /* ------------------------------------------------------------- works --- */
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var ARROW = '<svg class="ar" viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
  var T = {
    view:  { en: 'View Project',  ar: 'تفاصيل المشروع' },
    watch: { en: 'Watch',         ar: 'مشاهدة' },
    aProm: { en: 'The Promo',          ar: 'البرومو' },
    aPost: { en: 'The Poster',         ar: 'البوستر' },
    aOst:  { en: 'Soundtrack',         ar: 'الموسيقى التصويرية' }
  };

  /* The six things the client asked every film to carry, as a row of actions
     fixed to the foot of its display. A button is drawn only when there is
     something behind it, so a film with no promo or no score shows five and
     still reads as finished rather than broken. */
  /* A film may ship one poster or one per language — the client gave علي إسماعيل
     an Arabic sheet and an English sheet, so each reader gets their own. A plain
     string still works, which is what every other title has. */
  /* Client, 16 Oct: project dates show only in section 01. */
  function yearOf(p) { return p && p.division === 'full' ? (p.year || '') : ''; }
  function plateN(p) { return yearOf(p) ? String(yearOf(p)).slice(-2) : (p.division === 'post' ? '02' : '03'); }

  /* Client, 16 Oct: every project shows in its own frame shape — reels and
     shorts tall (9:16), films and programmes wide (16:9). `ratio` in work-data
     wins; `portrait: true` means 9:16. */
  function ratioOf(p) { return (p && p.ratio) || (p && p.portrait ? '9/16' : '16/9'); }
  function isTall(p) { var r = ratioOf(p).split('/'); return (+r[0]) < (+r[1]); }
  function isSquare(p) { var r = ratioOf(p).split('/'); return (+r[0]) === (+r[1]); }

  function posterSrc(v, l) {
    return (v && typeof v === 'object') ? (v[l] || v.en || v.ar) : v;
  }

  /* Client, 16 Oct: every button names what the project actually is —
     "Watch the Showreel", "Watch the Programme", "Watch the Documentary"… */
  var KINDS = {
    doc:   { watch:['Watch the Documentary','مشاهدة الفيلم الوثائقي'], sum:['Documentary Summary','ملخص الفيلم الوثائقي'], stills:['Stills from the Documentary','صور من الفيلم الوثائقي'], eps:['Episodes','الحلقات'], ep:['Watch the Episode','مشاهدة الحلقة'] },
    drama: { watch:['Watch the Docudrama','مشاهدة الدراما الوثائقية'], sum:['Docudrama Summary','ملخص الدراما الوثائقية'], stills:['Stills from the Docudrama','صور من الدراما الوثائقية'], eps:['Episodes','الحلقات'], ep:['Watch the Episode','مشاهدة الحلقة'] },
    series:{ watch:['Watch the Series','مشاهدة السلسلة'], sum:['Series Summary','ملخص السلسلة'], stills:['Stills from the Series','صور من السلسلة'], eps:['Episodes','الحلقات'], ep:['Watch the Episode','مشاهدة الحلقة'] },
    prog:  { watch:['Watch the Programme','مشاهدة البرنامج'], sum:['Programme Summary','ملخص البرنامج'], stills:['Stills from the Programme','صور من البرنامج'], eps:['Episodes','الحلقات'], ep:['Watch the Episode','مشاهدة الحلقة'] },
    reel:  { watch:['Watch the Showreel','مشاهدة الشوريل'], sum:['About the Showreel','عن الشوريل'], stills:['Stills from the Showreel','صور من الشوريل'], eps:['Pieces','الأجزاء'], ep:['Watch','مشاهدة'] },
    ad:    { watch:['Watch the Commercial','مشاهدة الإعلان'], sum:['About the Commercial','عن الإعلان'], stills:['Stills from the Commercial','صور من الإعلان'], eps:['Spots','الإعلانات'], ep:['Watch the Spot','مشاهدة الإعلان'] },
    corp:  { watch:['Watch the Corporate Film','مشاهدة الفيلم المؤسسي'], sum:['About the Film','عن الفيلم'], stills:['Stills from the Film','صور من الفيلم'], eps:['Films','الأفلام'], ep:['Watch the Film','مشاهدة الفيلم'] },
    exhib: { watch:['Watch the Films','مشاهدة الأفلام'], sum:['About the Films','عن الأفلام'], stills:['Stills from the Films','صور من الأفلام'], eps:['The Films','الأفلام'], ep:['Watch the Film','مشاهدة الفيلم'] },
    short: { watch:['Watch the Short Film','مشاهدة الفيلم القصير'], sum:['Film Summary','ملخص الفيلم'], stills:['Stills from the Film','صور من الفيلم'], eps:['Episodes','الحلقات'], ep:['Watch the Episode','مشاهدة الحلقة'] },
    film:  { watch:['Watch the Film','مشاهدة الفيلم'], sum:['Film Summary','ملخص الفيلم'], stills:['Stills from the Film','صور من الفيلم'], eps:['Episodes','الحلقات'], ep:['Watch the Episode','مشاهدة الحلقة'] }
  };
  function kindOf(p) {
    if (p && p.kind && KINDS[p.kind]) return p.kind;
    var c = ((p && p.category && p.category.en) || '').toLowerCase();
    if (/showreel/.test(c)) return 'reel';
    if (/programme|program|television/.test(c)) return 'prog';
    if (/series/.test(c)) return 'series';
    if (/drama/.test(c)) return 'drama';
    if (/exhibition/.test(c)) return 'exhib';
    if (/commercial|advert/.test(c)) return 'ad';
    if (/corporate/.test(c)) return 'corp';
    if (/short/.test(c)) return 'short';
    if (/documentary/.test(c)) return 'doc';
    return 'film';
  }
  function K(p, key, l) { var v = KINDS[kindOf(p)][key]; return l === 'ar' ? v[1] : v[0]; }
  function projectHref(project, lang) {
    return '/' + lang + '/work/' + encodeURIComponent(project.id);
  }

  function actions(p, l) {
    var href = projectHref(p, l);
    var a = [];
    var add = function (label, to, mode) {
      a.push('<a class="act" href="' + esc(to) + '"' +
             (mode === 'ext' ? ' target="_blank" rel="noopener"' : '') +
             (mode === 'dl' ? ' data-lb' : '') + '>' + label + '</a>');
    };
    if (p.embed || p.watch)                       add(K(p, 'watch', l), href + '#film');
    /* A series earns a way into its episode list; without it a title whose
       films are all in the episodes block would show a single lone button. */
    if ((p.episodes || []).length)                add(K(p, 'eps', l),   href + '#episodes');
    if (p.promo)                                  add(T.aProm[l], p.promo, 'ext');
    if (p.poster)                                 add(T.aPost[l], posterSrc(p.poster, l), 'dl');
    if ((p.synopsis && (p.synopsis[l] || p.synopsis.en)) ||
        (p.desc && (p.desc[l] || p.desc.en)))     add(K(p, 'sum', l),  href + '#summary');
    if (p.soundtrack)                             add(T.aOst[l],  href + '#score');
    if ((p.gallery || []).length)                 add(K(p, 'stills', l), href + '#stills');
    return a.length ? '<div class="acts">' + a.join('') + '</div>' : '';
  }

  function row(p, l) {
    var title = esc(p.title[l] || p.title.en);
    var cat = esc((p.category && (p.category[l] || p.category.en)) || '');
    var role = esc((p.role && (p.role[l] || p.role.en)) || '');
    var desc = esc((p.desc && (p.desc[l] || p.desc.en)) || '');
    var href = projectHref(p, l);
    /* A vertical source frame (Drive posters, shorts) is flagged `portrait` in
       work-data and gets a 9:16 reel preview card instead of a wide 16:9 one,
       so the frame is never pillarboxed or cropped. */
    var reel = !!(p.image && isTall(p));
    var visual = p.image
      ? '<img src="' + esc(p.image) + '" srcset="' + esc(p.image.replace(/\.webp$/, '@sm.webp')) +
        (reel ? ' 450w, ' : ' 800w, ') + esc(p.image) + (reel ? ' 900w" ' : ' 1600w" ') +
        'sizes="' + (reel ? '(max-width:900px) 62vw, 24vw' : '(max-width:900px) 92vw, 46vw') + '" ' +
        'alt="' + title + '" loading="lazy" decoding="async" ' +
        (reel ? 'width="900" height="1600"' : 'width="1600" height="900"') + '>'
      : '<span class="plate" aria-hidden="true">' +
          '<span class="grain"></span><span class="plate-ring"></span>' +
          '<span class="plate-n">' + esc(plateN(p)) + '</span>' +
          (cat ? '<span class="lab plate-cat">' + cat + '</span>' : '') +
          '<span class="plate-mark">Spirit Media Production</span>' +
        '</span>';
    return '' +
      '<article class="work rv' + (reel ? ' work--reel' : '') + '">' +
        '<a class="work-fig" href="' + href + '" aria-label="' + title + '">' +
          visual +
          (reel ? '<span class="reel-play" aria-hidden="true"></span>' : '') +
          (yearOf(p) ? '<span class="work-yr">' + esc(yearOf(p)) + '</span>' : '') +
        '</a>' +
        '<div>' +
          (cat ? '<span class="lab lab--gold work-cat">' + cat + '</span>' : '') +
          '<h3 class="d3">' + title + '</h3>' +
          (desc ? '<p class="body">' + desc + '</p>' : '') +
          (role ? '<div class="work-role"><span>' + role + '</span></div>' : '') +
          actions(p, l) +
          '<div class="work-links">' +
            '<a class="cta" href="' + href + '">' + T.view[l] + ARROW + '</a>' +
            (p.watch ? '<a class="cta cta--gold" href="' + esc(p.watch) + '" target="_blank" rel="noopener">' +
                       T.watch[l] + ARROW + '</a>' : '') +
          '</div>' +
        '</div>' +
      '</article>';
  }

  /* The editorial collage the client chose: a small frame low on the left, a
     tall lead frame, the title block through the middle, two frames at the top
     right and one below them — then the six actions in a panel fixed to its
     foot. A frame that has not been supplied yet falls back to the film-leader
     plate, so the shape holds from the day a title is added to the day its
     stills arrive. */
  function collage(p, l) {
    var title = esc(p.title[l] || p.title.en);
    var cat   = esc((p.category && (p.category[l] || p.category.en)) || '');
    var role  = esc((p.role && (p.role[l] || p.role.en)) || '');
    var desc  = esc((p.desc && (p.desc[l] || p.desc.en)) || '');
    var href  = projectHref(p, l);
    /* Normally the collage tiles are stills. حكاية أغنية has none — it is four
       episodes and the client supplied a sheet for each — so `tiles` lets a
       title feed the collage without claiming to have stills. */
    var g     = p.tiles || p.gallery || [];
    /* A wide (16:9) title leads with a full film frame, never a tall crop of
       one: a still not already used in the tiles, or `lead` if set. */
    var lead0 = p.lead || (p.tiles ? (p.gallery || [])[0] : (p.gallery || [])[4]);
    var wide  = !isTall(p) && !isSquare(p) && lead0;
    var leadImg = (!isTall(p) && lead0) || '';

    var plate = function () {
      return '<span class="plate" aria-hidden="true"><span class="grain"></span>' +
             '<span class="plate-ring"></span><span class="plate-n">' +
             esc(plateN(p)) + '</span></span>';
    };
    var tile = function (src, cls) {
      var inner = src
        /* The small variant really is 800px across and the full one 1600 — say so,
           or the browser sizes the tile off a width that was never true. */
        ? '<img src="' + esc(src) + '" srcset="' + esc(src.replace(/\.webp$/, '@sm.webp')) +
          ' 800w, ' + esc(src) + ' 1600w" sizes="(max-width:640px) 50vw, 25vw" ' +
          'alt="" loading="lazy" decoding="async">'
        : plate();
      return '<a class="cg-fig ' + cls + '" href="' + href + '" tabindex="-1" aria-hidden="true">' +
             inner + '</a>';
    };

    return '' +
      '<article class="cg rv' + (isTall(p) ? ' cg--v' : isSquare(p) ? ' cg--v cg--s' : (wide ? ' cg--w' : '')) + '">' +
        tile(g[0], 'cg-a') +
        '<a class="cg-fig cg-main" href="' + href + '" aria-label="' + title + '">' +
          (leadImg
            ? '<img src="' + esc(leadImg) + '" srcset="' + esc(leadImg.replace(/\.webp$/, '@sm.webp')) + ' 800w, ' + esc(leadImg) +
              ' 1600w" sizes="(max-width:1080px) 92vw, 62vw" alt="' + title + '" loading="lazy" decoding="async">'
            : p.image
            ? '<img src="' + esc(p.image) + '" alt="' + title + '" loading="lazy" decoding="async">'
            : plate()) +
        '</a>' +
        '<div class="cg-tx">' +
          '<h3 class="d2 cg-t">' + title + '</h3>' +
          '<p class="lab cg-meta">' + (yearOf(p) ? esc(yearOf(p)) + (cat ? ' &middot; ' : '') : '') + cat + '</p>' +
          '<span class="cg-rule" aria-hidden="true"></span>' +
          (desc ? '<p class="body cg-d">' + desc + '</p>' : '') +
          (role ? '<p class="lab cg-role">' + role + '</p>' : '') +
        '</div>' +
        tile(g[1], 'cg-b') +
        tile(g[2], 'cg-c') +
        tile(g[3], 'cg-d') +
        '<div class="cg-foot">' +
          actions(p, l) +
          /* Same buttons as the list cards (client's pick, Oct 2026). */
          '<div class="work-links">' +
            '<a class="cta" href="' + href + '">' + T.view[l] + ARROW + '</a>' +
            (p.watch ? '<a class="cta cta--gold" href="' + esc(p.watch) + '" target="_blank" rel="noopener">' +
                       T.watch[l] + ARROW + '</a>' : '') +
          '</div>' +
        '</div>' +
      '</article>';
  }

  /* The collage is the client's chosen treatment for his own productions, so
     section 01 uses it whether or not the stills have arrived; elsewhere a
     title earns it by having a lead frame and three more. */
  function card(p, l, force) {
    return (force || (p.image && (p.tiles || p.gallery || []).length >= 3)) ? collage(p, l) : row(p, l);
  }

  /* ------------------------------------------------- client panel (Oct 20) */
  /* Omar's own composition ("قالب واجهة إعلامية عربية سينمائية"): the poster in a
     red frame, the title, meta and "about" through the middle, the key frame in
     a slanted, glowing frame, and a row of cards underneath — promo, watch,
     stills, soundtrack — each captioned with an arrow rule. The frame takes the
     project's own shape: 16:9 films, 9:16 reels, 1:1 square spots. */
  var P = {
    about: { en: 'About the Work', ar: 'عن العمل' },
    more:  { en: 'From the Work',  ar: 'من العمل' },
    tracks:{ en: 'tracks', ar: 'مقطوعة' }
  };
  var WAVE = (function () {
    var b = '', h = [6,12,20,9,16,26,14,8,22,30,18,10,24,15,7,19,28,12,9,17,23,11,6,14,21,27,13,8,16,10];
    for (var i = 0; i < h.length; i++) b += '<rect x="' + (i * 6) + '" y="' + (16 - h[i] / 2) + '" width="3" height="' + h[i] + '" rx="1.5"/>';
    return '<svg class="pn-wave" viewBox="0 0 180 32" aria-hidden="true">' + b + '</svg>';
  })();
  function srcset(src, big, small) {
    return esc(src.replace(/\.webp$/, '@sm.webp')) + ' ' + small + 'w, ' + esc(src) + ' ' + big + 'w';
  }
  function panel(p, l) {
    var title = esc(p.title[l] || p.title.en);
    var cat   = esc((p.category && (p.category[l] || p.category.en)) || '');
    var role  = esc((p.role && (p.role[l] || p.role.en)) || '');
    var desc  = esc((p.desc && (p.desc[l] || p.desc.en)) || '');
    var href  = projectHref(p, l);
    var g     = p.gallery || [];
    var tall  = isTall(p), sq = isSquare(p);
    var collageType = !!(p.tiles || g.length >= 3);
    /* key frame: Omar's chosen still, else a full film frame, else the lead */
    var hero  = p.hero || (!tall && !sq && (p.tiles ? g[0] : g[4])) || (sq && g[0]) || p.image || '';
    /* poster slot: the one-sheet, else the portrait lead the collage used */
    var poster = p.pnPoster ? p.pnPoster : p.poster ? posterSrc(p.poster, l) : (collageType && !tall && p.image) || '';
    var used = {}; used[hero] = 1;
    var pick = function (list) { for (var i = 0; i < list.length; i++) if (list[i] && !used[list[i]]) { used[list[i]] = 1; return list[i]; } return ''; };

    var cards = [];
    var card = function (cls, label, to, inner, ext) {
      cards.push('<a class="pn-card ' + cls + '" href="' + esc(to) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' +
        '<span class="pn-thumb">' + inner + '</span>' +
        '<span class="pn-cap"><span>' + label + '</span><i aria-hidden="true"></i></span></a>');
    };
    var plain = function (src) { return '<img src="' + esc(src) + '" alt="" loading="lazy" decoding="async">'; };
    var img = function (src) {
      return src ? '<img src="' + esc(src) + '" srcset="' + srcset(src, 1600, 800) + '" sizes="(max-width:900px) 46vw, 22vw" alt="" loading="lazy" decoding="async">' : '<span class="plate" aria-hidden="true"><span class="grain"></span></span>';
    };
    if (p.promo) card('pn-promo', T.aProm[l], p.promo, img(pick(g.slice(1).concat(p.tiles || [], [hero]))) + '<span class="pn-play" aria-hidden="true"></span>', true);
    if (p.embed || p.watch) card('pn-watch', K(p, 'watch', l), href + '#film', p.watchImg ? plain(p.watchImg) : img(pick(g.slice(2).concat(p.tiles || [], [p.image, hero]))) + '<span class="pn-play" aria-hidden="true"></span>');
    if ((p.episodes || []).length) {
      var ep = p.epsImg || (p.episodes.filter(function (e) { return e.poster; })[0] || {}).poster;
      card('pn-eps', K(p, 'eps', l), href + '#episodes', ep ? '<img src="' + esc(ep) + '" alt="" loading="lazy" decoding="async">' : img(''));
    }
    if (g.length || p.stills) {
      var st = p.stills ? p.stills.slice(0, 4) : [];
      if (!p.stills) for (var i = 0; i < g.length && st.length < 4; i++) if (!used[g[i]]) st.push(g[i]);
      if (!p.stills && st.length < 4) for (var j = 0; j < g.length && st.length < 4; j++) if (st.indexOf(g[j]) < 0) st.push(g[j]);
      card('pn-stills pn-n' + st.length, K(p, 'stills', l), href + '#stills',
        st.map(function (s) { return '<img src="' + esc(s.replace(/\.webp$/, '@sm.webp')) + '" alt="" loading="lazy" decoding="async">'; }).join(''));
    }
    if (p.soundtrack) {
      var n = (p.soundtrack.tracks || []).length;
      card('pn-ost', T.aOst[l], href + '#score',
        (p.soundtrack.cover ? '<img src="' + esc(p.soundtrack.cover) + '" alt="" loading="lazy" decoding="async">' : '') +
        '<span class="pn-ost-ui"><span class="pn-play pn-play--big" aria-hidden="true"></span>' + WAVE +
        (n ? '<span class="pn-len">' + n + ' ' + P.tracks[l] + '</span>' : '') + '</span>');
    }

    var meta = [cat, yearOf(p)].filter(Boolean).join(' <span class="pn-dot">&bull;&bull;</span> ');
    return '' +
      '<article class="pn rv' + (tall ? ' pn--v' : sq ? ' pn--s' : '') + (poster ? '' : ' pn--noposter') + '">' +
        (poster ? '<a class="pn-poster" href="' + esc(poster) + '" data-lb aria-label="' + title + ' — ' + T.aPost[l] + '"><img src="' + esc(poster) + '" alt="" loading="lazy" decoding="async"></a>' : '') +
        '<div class="pn-tx">' +
          '<h3 class="pn-t"><a href="' + href + '">' + title + '</a></h3>' +
          '<span class="pn-rule" aria-hidden="true"></span>' +
          (meta ? '<p class="pn-meta">' + meta + '</p>' : '') +
          (desc ? '<h4 class="pn-h">' + P.about[l] + '<i aria-hidden="true"></i></h4><p class="pn-d">' + desc + '</p>' : '') +
          (role ? '<p class="pn-role">' + role + '</p>' : '') +
          '<a class="cta pn-go" href="' + href + '">' + T.view[l] + ARROW + '</a>' +
        '</div>' +
        '<a class="pn-hero" href="' + href + '" tabindex="-1" aria-hidden="true"><span class="pn-hero-in"' + (hero ? ' style="--bg:url(&quot;' + esc(hero.replace(/\.webp$/, '@sm.webp')) + '&quot;)"' : '') + '>' +
          (hero ? '<img src="' + esc(hero) + '"' + (!tall && !sq && /-(hero|0[2-9]|1\d)\.webp$/.test(hero) || hero.indexOf('16x9') > 0 ? ' srcset="' + srcset(hero, 1600, 800) + '" sizes="(max-width:900px) 92vw, 46vw"' : '') + ' alt="" loading="lazy" decoding="async">' : '<span class="plate" aria-hidden="true"><span class="grain"></span></span>') +
        '</span></a>' +
        (cards.length ? '<div class="pn-row"><h4 class="pn-h pn-h--row">' + P.more[l] + '<i aria-hidden="true"></i></h4><div class="pn-cards pn-c' + cards.length + '">' + cards.join('') + '</div></div>' : '') +
      '</article>';
  }

  var teaser = document.getElementById('worksTeaser');
  if (teaser && window.SPIRIT_WORKS) {
    var drawTeaser = function () {
      var l = L();
      /* The front page is the shop window, so two rules apply that the Work
         page does not need: it leads with Spirit's own productions, and it
         only shows titles that have a real still — topping up from the
         co-productions rather than filling it with placeholder cards. */
      var recent = function (a) {
        return a.sort(function (x, y) { return (y.year || 0) - (x.year || 0); });
      };
      var shot = function (d) {
        return recent(window.SPIRIT_WORKS.filter(function (p) {
          return p.division === d && p.image;
        }));
      };
      var pick = shot('full').concat(shot('support')).slice(0, 4);
      if (!pick.length) pick = recent(window.SPIRIT_WORKS.slice()).slice(0, 4);
      teaser.innerHTML = pick.map(function (p) { return card(p, l); }).join('');
      watch([].slice.call(teaser.querySelectorAll('.rv')));
    };
    drawTeaser();
    document.addEventListener('langchange', drawTeaser);
  }

  var grid = document.getElementById('works');
  if (grid && window.SPIRIT_WORKS) {
    /* Oldest first by default. The client's brief reads the section from the
       bottom up — "هنبدا من تحت بفيلم اسمه موتورينو العاصمة" — so Motorino, the
       first production the company made, opens section 01 and the filmography
       runs forward from there. The control still flips it either way. */
    var order = 'oldest';
    try { order = localStorage.getItem('spirit-sort') || 'oldest'; } catch (e) {}

    /* Our Work reads as three separate bodies of work. Each section draws its
       own full-bleed cover carrying its number, title, lead and description,
       then its own list. The sort control at the top reorders all three at
       once, so the reading order never differs between them. A section with no
       titles yet is left out rather than drawn as an empty heading. */
    var band = function (d, items, l) {
      var t    = esc(d.title[l] || d.title.en);
      var lead = esc((d.lead && (d.lead[l] || d.lead.en)) || '');
      var desc = esc((d.desc && (d.desc[l] || d.desc.en)) || '');
      var fig  = d.image
        ? '<img src="' + esc(d.image) + '" srcset="' +
          esc(d.image.replace(/\.webp$/, '@sm.webp')) + ' 1200w, ' + esc(d.image) + ' 2400w" ' +
          'sizes="100vw" alt="" loading="lazy" decoding="async">'
        : '<span class="plate" aria-hidden="true"><span class="grain"></span>' +
          '<span class="plate-ring"></span><span class="plate-n">' + esc(d.n) + '</span>' +
          '<span class="plate-mark">Spirit Media Production</span></span>';
      return '' +
        '<section class="band" id="band-' + esc(d.id) + '">' +
          '<figure class="band-fig rv">' + fig +
            '<span class="band-scrim" aria-hidden="true"></span>' +
            '<figcaption class="band-cap"><span class="wrap">' +
              '<span class="band-box">' +
                '<span class="lab band-n">' + esc(d.n) + '</span>' +
                '<span class="d2 band-t">' + t + '</span>' +
                (lead ? '<span class="lab lab--gold band-lead">' + lead + '</span>' : '') +
                (desc ? '<span class="band-d">' + desc + '</span>' : '') +
              '</span>' +
            '</span></figcaption>' +
          '</figure>' +
          '<div class="wrap"><div class="works">' +
            items.map(function (p) { return panel(p, l); }).join('') +
          '</div></div>' +
        '</section>';
    };

    var draw = function () {
      var l = L();
      var list = window.SPIRIT_WORKS.slice().sort(function (a, b) {
        var ay = a.year || 0, by = b.year || 0;
        return order === 'oldest' ? ay - by : by - ay;
      });
      var bands = window.SPIRIT_DIVISIONS || [];
      var shown = 0;
      grid.innerHTML = bands.length
        ? bands.map(function (d) {
            var items = list.filter(function (p) { return p.division === d.id; });
            shown += items.length;
            return items.length ? band(d, items, l) : '';
          }).join('')
        : '<div class="wrap"><div class="works">' +
          list.map(function (p) { return card(p, l); }).join('') + '</div></div>';
      watch([].slice.call(grid.querySelectorAll('.rv')));
      var c = document.querySelector('[data-work-count]');
      if (c) c.textContent = shown || list.length;
      document.querySelectorAll('.sort-o').forEach(function (o) {
        o.setAttribute('aria-checked', o.getAttribute('data-sort') === order ? 'true' : 'false');
      });
      var lbl = document.querySelector('[data-sort-label]');
      if (lbl) {
        lbl.innerHTML = order === 'oldest'
          ? '<span data-l="en">Oldest First</span><span data-l="ar">القديم أولاً</span>'
          : '<span data-l="en">Newest First</span><span data-l="ar">الحديث أولاً</span>';
      }
    };

    var sb = document.getElementById('sortBtn'), sm = document.getElementById('sortMenu');
    if (sb && sm) {
      sb.addEventListener('click', function (e) {
        e.stopPropagation();
        var o = sm.classList.toggle('open');
        sb.setAttribute('aria-expanded', o ? 'true' : 'false');
      });
      sm.addEventListener('click', function (e) {
        var o = e.target.closest('.sort-o');
        if (!o) return;
        order = o.getAttribute('data-sort');
        try { localStorage.setItem('spirit-sort', order); } catch (err) {}
        draw();
        sm.classList.remove('open');
        sb.setAttribute('aria-expanded', 'false');
      });
      document.addEventListener('click', function (e) {
        if (!e.target.closest('.sorter')) {
          sm.classList.remove('open'); sb.setAttribute('aria-expanded', 'false');
        }
      });
      addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { sm.classList.remove('open'); sb.setAttribute('aria-expanded', 'false'); }
      });
    }
    /* The server already renders the list in English, oldest first. Redrawing
       it on load would discard that HTML and repeat the whole render for no
       visible change, so only draw when the locale or the saved sort differs
       from what the server sent. */
    var serverLang = document.documentElement.getAttribute('lang') === 'ar' ? 'ar' : 'en';
    if (serverLang !== 'en' || order !== 'oldest') draw();
    document.addEventListener('langchange', draw);
  }

  /* --------------------------------------------------------------- form -- */
  var form = document.getElementById('contactForm');
  if (form) {
    var msg = document.getElementById('formMsg');
    var say = function (kind, en, ar) {
      if (!msg) return;
      msg.className = 'fmsg ' + kind;
      msg.innerHTML = '<span data-l="en">' + en + '</span><span data-l="ar">' + ar + '</span>';
    };
    var ts = document.getElementById('f-ts');
    if (ts) ts.value = Date.now();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      if (!String(fd.get('name') || '').trim() || !String(fd.get('email') || '').trim() ||
          !String(fd.get('message') || '').trim()) {
        say('err', 'Please complete the required fields.', 'يرجى استكمال الحقول المطلوبة.');
        return;
      }
      var btn = form.querySelector('[type="submit"]');
      if (btn) { btn.disabled = true; btn.style.opacity = '.55'; }
      fd.set('lang', L());

      fetch(form.getAttribute('action'), { method: 'POST', body: fd })
        .then(function (r) { return r.json().catch(function () { return { ok: r.ok }; }); })
        .then(function (res) {
          if (res && res.ok) {
            form.reset();
            say('ok', 'Thank you — your message has been sent. We will be in touch shortly.',
                      'شكرًا لك — تم إرسال رسالتك. سنتواصل معك قريبًا.');
          } else {
            say('err', (res && res.error) || 'Something went wrong. Please email us directly.',
                       'حدث خطأ ما. يرجى مراسلتنا عبر البريد الإلكتروني مباشرة.');
          }
        })
        .catch(function () {
          say('err', 'Network error. Please email info@spiritmediaproduction.com.',
                     'خطأ في الشبكة. يرجى مراسلتنا على info@spiritmediaproduction.com.');
        })
        .finally(function () { if (btn) { btn.disabled = false; btn.style.opacity = ''; } });
    });
  }

  /* ---------------------------------------------------------------- map -- */
  var map = document.querySelector('[data-map]');
  if (map && 'IntersectionObserver' in window) {
    var mio = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) {
        var f = document.createElement('iframe');
        f.src = map.getAttribute('data-map');
        f.loading = 'lazy';
        f.title = 'Mokattam City, Cairo';
        f.referrerPolicy = 'no-referrer-when-downgrade';
        map.appendChild(f);
        mio.disconnect();
      }
    }, { rootMargin: '360px' });
    mio.observe(map);
  }

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
