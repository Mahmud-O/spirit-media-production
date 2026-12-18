'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Site-wide behaviour, ported from the old public/assets/js/spirit-site.js:
 * scroll reveals, smooth-scroll buttons, the showreel / film facades and
 * landing on a #band-* section of the work page.
 *
 * Everything is driven by the same data-* hooks the markup already uses, so
 * pages stay server-rendered and only the behaviour runs in the browser.
 */
export default function SiteBehavior({ scope = 'home' }) {
  const pathname = usePathname();

  useEffect(() => {
    const reduce =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups = [];

    /* reveal: [data-rv] (or legacy .rv) gets data-in when it enters the viewport */
    const revealEls = document.querySelectorAll('[data-rv], .rv, #track');
    if ('IntersectionObserver' in window && !reduce) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              entry.target.setAttribute('data-in', '');
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
      );
      revealEls.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    } else {
      revealEls.forEach((el) => {
        el.classList.add('in');
        el.setAttribute('data-in', '');
      });
    }

    /* hero background film: hold a still frame for reduced-motion users,
       otherwise only play while the hero is on screen */
    const heroVideo = document.querySelector('.hero-bg-video');
    if (heroVideo) {
      if (reduce) {
        heroVideo.autoplay = false;
        const holdStill = () => {
          heroVideo.pause();
          try {
            heroVideo.currentTime = 5.5;
          } catch {
            /* metadata not ready yet; loadedmetadata handler retries */
          }
        };
        if (heroVideo.readyState >= 1) holdStill();
        else heroVideo.addEventListener('loadedmetadata', holdStill, { once: true });
        cleanups.push(() => heroVideo.removeEventListener('loadedmetadata', holdStill));
      } else if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) heroVideo.play().catch(() => {});
            else heroVideo.pause();
          },
          { threshold: 0 }
        );
        io.observe(heroVideo);
        cleanups.push(() => io.disconnect());
      }
    }

    /* every [data-scroll="#id"] button scrolls to its target */
    document.querySelectorAll('[data-scroll]').forEach((button) => {
      const onClick = () => {
        const target = document.querySelector(button.dataset.scroll);
        if (target) target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      };
      button.addEventListener('click', onClick);
      cleanups.push(() => button.removeEventListener('click', onClick));
    });

    /* self-hosted reel: swap the poster for the phone's own video player */
    document.querySelectorAll('.reel-frame[data-video-lg]').forEach((frame) => {
      let video = null;
      const play = () => {
        if (video) {
          const q = video.play();
          if (q && q.catch) q.catch(() => {});
          return;
        }
        const small = Math.min(window.screen.width, window.innerWidth) < 900;
        video = document.createElement('video');
        video.src = small ? frame.dataset.videoSm : frame.dataset.videoLg;
        video.controls = true;
        video.playsInline = true;
        video.setAttribute('playsinline', '');
        video.preload = 'auto';
        const img = frame.querySelector('img');
        if (img) video.poster = img.currentSrc || img.src;
        video.setAttribute('aria-label', 'Spirit Media Production — Showreel');
        frame.appendChild(video);
        frame.classList.add('playing');
        const p = video.play();
        if (p && p.catch) p.catch(() => {});
      };
      const onClick = (event) => {
        if (event.target.tagName !== 'VIDEO') play();
      };
      const onKey = (event) => {
        if (event.target === frame && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault();
          play();
        }
      };
      frame.addEventListener('click', onClick);
      frame.addEventListener('keydown', onKey);
      cleanups.push(() => {
        frame.removeEventListener('click', onClick);
        frame.removeEventListener('keydown', onKey);
      });
    });

    /* embedded reel / film. Drive cannot autoplay, so its iframe is loaded
       quietly as it approaches the viewport; the first tap then hits the real
       play button. YouTube / Vimeo keep a click-to-inject facade. */
    document.querySelectorAll('.reel-frame[data-embed]').forEach((frame) => {
      const src = frame.dataset.embed;
      const drive = /drive\.google\.com/.test(src);
      let iframe = null;
      if (drive) frame.classList.add('is-drive');

      const make = (auto) => {
        if (iframe) return iframe;
        let url = src;
        if (auto && !drive) {
          url += (url.indexOf('?') < 0 ? '?' : '&') + 'autoplay=1&playsinline=1&rel=0' + (/youtube(-nocookie)?\.com\/embed\//.test(src) ? '&vq=hd1080' : '');
        }
        iframe = document.createElement('iframe');
        iframe.src = url;
        iframe.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture';
        iframe.allowFullscreen = true;
        iframe.title = frame.dataset.embedTitle || 'Spirit Media Production — Showreel';
        /* The facade recipes carry no iframe sizing, so stretch the player
           over the whole frame here — otherwise it renders at the default
           300x150 box in the corner of the poster. */
        iframe.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0';
        iframe.setAttribute('loading', 'eager');
        iframe.style.opacity = '0';
        iframe.addEventListener('load', () => {
          iframe.style.opacity = '1';
          frame.classList.remove('loading');
          frame.classList.add('playing');
        });
        frame.appendChild(iframe);
        return iframe;
      };

      const play = () => {
        if (frame.classList.contains('playing')) return;
        frame.classList.add('loading');
        make(true);
      };
      const onKey = (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          play();
        }
      };
      frame.addEventListener('click', play);
      frame.addEventListener('keydown', onKey);
      cleanups.push(() => {
        frame.removeEventListener('click', play);
        frame.removeEventListener('keydown', onKey);
      });

      if (drive) {
        /* Arm the quiet observer only once the page itself has loaded:
           injecting the iframe before window "load" makes the load event
           wait on Drive (very slow on Arabic pages, where fonts used to
           delay hydration). A click before load still plays via play(). */
        const armDrive = () => {
          if (iframe) return;
          if ('IntersectionObserver' in window) {
            const obs = new IntersectionObserver(
              (entries) => {
                if (entries[0].isIntersecting) {
                  obs.disconnect();
                  make(false);
                }
              },
              { rootMargin: '900px 0px' }
            );
            obs.observe(frame);
            cleanups.push(() => obs.disconnect());
          } else {
            make(false);
          }
        };
        if (document.readyState === 'complete') {
          armDrive();
        } else {
          const onLoad = () => armDrive();
          window.addEventListener('load', onLoad, { once: true });
          cleanups.push(() => window.removeEventListener('load', onLoad));
        }
      }
    });

    /* lightbox for posters and stills (a[data-lb]) */
    let lb = null;
    let lbList = [];
    let lbAt = 0;
    const lbShow = (index) => {
      if (!lb) return;
      lbAt = (index + lbList.length) % lbList.length;
      const img = lb.querySelector('img');
      const entry = lbList[lbAt] || {};
      if (img) {
        img.src = typeof entry === 'string' ? entry : entry.href;
        img.alt = (typeof entry === 'object' && entry.alt) || '';
      }
      lb.querySelectorAll('[data-lb-nav]').forEach((button) => {
        button.hidden = lbList.length < 2;
      });
    };
    const lbClose = () => {
      if (!lb) return;
      lb.classList.remove('on');
      document.documentElement.style.overflow = '';
      const img = lb.querySelector('img');
      if (img) img.removeAttribute('src');
    };
    const lbOpen = (href, group, alt = '') => {
      if (!lb) {
        lb = document.createElement('div');
        lb.className =
          'fixed inset-0 z-[200] hidden items-center justify-center bg-[rgba(5,5,6,.94)] p-[clamp(16px,4vw,56px)] [&.on]:flex';
        lb.setAttribute('role', 'dialog');
        lb.setAttribute('aria-modal', 'true');
        lb.innerHTML =
          '<button type="button" data-lb-close aria-label="Close" class="absolute end-4 top-4 grid h-12 w-12 place-items-center border border-[rgba(244,241,234,.25)] bg-[rgba(11,11,12,.6)] text-[28px] leading-none text-paper hover:border-red hover:text-red-tx">&times;</button>' +
          '<button type="button" data-lb-nav data-lb-prev aria-label="Previous" class="absolute start-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center border border-[rgba(244,241,234,.25)] bg-[rgba(11,11,12,.6)] text-[28px] leading-none text-paper hover:border-red hover:text-red-tx rtl:scale-x-[-1]">&#8249;</button>' +
          '<img alt="" class="max-h-full max-w-full object-contain shadow-[0_30px_80px_rgba(0,0,0,.6)]" />' +
          '<button type="button" data-lb-nav data-lb-next aria-label="Next" class="absolute end-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center border border-[rgba(244,241,234,.25)] bg-[rgba(11,11,12,.6)] text-[28px] leading-none text-paper hover:border-red hover:text-red-tx rtl:scale-x-[-1]">&#8250;</button>';
        document.body.appendChild(lb);
        lb.addEventListener('click', onLbClick);
      }
      const all = group ? Array.from(document.querySelectorAll(`a[data-lb="${group}"]`)) : [];
      const altOf = (a) => {
        const img = a && a.querySelector('img');
        return (img && img.alt) || (a && a.getAttribute('aria-label')) || '';
      };
      lbList = group
        ? all.map((a) => ({ href: a.getAttribute('href'), alt: altOf(a) }))
        : [{ href, alt }];
      lbShow(Math.max(0, lbList.findIndex((e) => e.href === href)));
      lb.classList.add('on');
      document.documentElement.style.overflow = 'hidden';
    };
    const onLbClick = (event) => {
      if (!lb) return;
      if (event.target.closest('[data-lb-prev]')) {
        lbShow(lbAt - 1);
        return;
      }
      if (event.target.closest('[data-lb-next]')) {
        lbShow(lbAt + 1);
        return;
      }
      if (event.target.tagName !== 'IMG') lbClose();
    };
    const onLbOpen = (event) => {
      const anchor = event.target.closest('a[data-lb]');
      if (!anchor) return;
      event.preventDefault();
      const aImg = anchor.querySelector('img');
      lbOpen(
        anchor.getAttribute('href'),
        anchor.getAttribute('data-lb') || '',
        (aImg && aImg.alt) || anchor.getAttribute('aria-label') || ''
      );
    };
    const onLbKey = (event) => {
      if (!lb || !lb.classList.contains('on')) return;
      const rtl = document.documentElement.dir === 'rtl';
      if (event.key === 'Escape') lbClose();
      if (event.key === 'ArrowRight') lbShow(lbAt + (rtl ? -1 : 1));
      if (event.key === 'ArrowLeft') lbShow(lbAt + (rtl ? 1 : -1));
    };
    document.addEventListener('click', onLbOpen);
    document.addEventListener('keydown', onLbKey);
    cleanups.push(() => {
      document.removeEventListener('click', onLbOpen);
      document.removeEventListener('keydown', onLbKey);
      if (lb) {
        lb.removeEventListener('click', onLbClick);
        lb.remove();
        lb = null;
      }
      document.documentElement.style.overflow = '';
    });

    /* soundtrack: native in-site playback, one track at a time; clicking the
       current track toggles play/pause, the row icon follows playback state */
    const OST_PLAY_D = 'M8 5v14l11-7z';
    const OST_PAUSE_D = 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z';
    const ostIcon = (btn, playing) => {
      const path = btn && btn.querySelector('svg path');
      if (path) path.setAttribute('d', playing ? OST_PAUSE_D : OST_PLAY_D);
    };
    const onTrack = (event) => {
      const button = event.target.closest('button[data-src]');
      if (!button) return;
      const body = button.closest('[data-ost]');
      if (!body) return;
      const player = body.querySelector('[data-ost-player]');
      const status = body.querySelector('[data-ost-status]');
      const source = button.getAttribute('data-src');
      if (!player || !source) return;
      const name = button.getAttribute('data-track-name') || '';
      const l = document.documentElement.lang === 'ar' ? 'ar' : 'en';
      const mark = (current, playing) => {
        body.querySelectorAll('button[data-src]').forEach((option) => {
          const on = option === current;
          option.setAttribute('aria-current', on ? 'true' : 'false');
          ostIcon(option, on && playing);
        });
      };
      if (player.dataset.src === source) {
        if (player.paused) {
          player.play().catch(() => {});
          mark(button, true);
        } else {
          player.pause();
          mark(button, false);
        }
        return;
      }
      player.dataset.src = source;
      player.src = source;
      player.hidden = false;
      mark(button, true);
      if (status) {
        status.textContent = (l === 'ar' ? 'المقطوعة قيد التشغيل: ' : 'Now playing: ') + name;
        status.removeAttribute('aria-invalid');
      }
      player.play().catch(() => ostIcon(button, false));
    };
    document.addEventListener('click', onTrack);
    cleanups.push(() => document.removeEventListener('click', onTrack));
    document.querySelectorAll('[data-ost]').forEach((body) => {
      const player = body.querySelector('[data-ost-player]');
      const status = body.querySelector('[data-ost-status]');
      if (!player) return;
      const buttons = () => body.querySelectorAll('button[data-src]');
      const clearState = () => {
        buttons().forEach((option) => {
          option.setAttribute('aria-current', 'false');
          ostIcon(option, false);
        });
      };
      const onPause = () => {
        const current = body.querySelector('button[data-src][aria-current="true"]');
        ostIcon(current, false);
      };
      const onEnded = () => clearState();
      const onError = () => {
        clearState();
        delete player.dataset.src;
        if (!status) return;
        const l = document.documentElement.lang === 'ar' ? 'ar' : 'en';
        status.textContent = status.getAttribute(`data-error-${l}`) || '';
        status.setAttribute('aria-invalid', 'true');
      };
      player.addEventListener('pause', onPause);
      player.addEventListener('ended', onEnded);
      player.addEventListener('error', onError);
      cleanups.push(() => {
        player.removeEventListener('pause', onPause);
        player.removeEventListener('ended', onEnded);
        player.removeEventListener('error', onError);
      });
    });

    /* landing on /work#band-full|post|support once the page has rendered */    const bandLanding = () => {
      if (scope !== 'work') return undefined;
      const hash = window.location.hash;
      if (!/^#band-/.test(hash)) return undefined;
      const target = document.getElementById(hash.slice(1));
      if (!target) return undefined;

      let userScrolled = false;
      const stop = () => {
        userScrolled = true;
      };
      const navHeight = () => {
        const nav = document.getElementById('nav');
        return nav ? nav.offsetHeight : 76;
      };
      const timers = [];
      const step = () => {
        if (userScrolled) return;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight();
        window.scrollTo({ top, behavior: 'auto' });
      };
      window.addEventListener('wheel', stop, { passive: true });
      window.addEventListener('touchmove', stop, { passive: true });
      [0, 160, 420, 900].forEach((delay) => timers.push(window.setTimeout(step, delay)));
      return () => {
        window.removeEventListener('wheel', stop);
        window.removeEventListener('touchmove', stop);
        timers.forEach((id) => window.clearTimeout(id));
      };
    };
    const cancelLanding = bandLanding();
    if (cancelLanding) cleanups.push(cancelLanding);

    return () => cleanups.forEach((fn) => fn && fn());
  }, [pathname, scope]);

  return null;
}
