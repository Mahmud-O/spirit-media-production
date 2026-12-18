import { memo } from 'react';
import Image from 'next/image';

import { txt, kindText, actionLabels, panelLabels } from './workLabels';

/* One project panel on the work list: poster + text + hero still on a
   grid, plus a row of cards (promo / watch / episodes / stills / OST)
   linking into the project page. Markup and classes are unchanged from
   the original Work.jsx monolith — this file only splits it up. */

const posterSrc = (v, l) => (v && typeof v === 'object' ? v[l] || v.en || v.ar : v);
const ratioOf = (p) => p.ratio || (p.portrait ? '9/16' : '16/9');
const isTall = (p) => {
  const r = ratioOf(p).split('/');
  return +r[0] < +r[1];
};
const isSquare = (p) => {
  const r = ratioOf(p).split('/');
  return +r[0] === +r[1];
};
const yearOf = (p) => (p && p.division === 'full' ? p.year || '' : '');
const hrefOf = (p, l) => `/${l}/work/${encodeURIComponent(p.id)}`;

const mp = (path) =>
  !path || path.startsWith('/') || /^https?:\/\//i.test(path) ? path : `/${path}`;

/* The hero still: explicit hero image, else a gallery frame that suits
   the panel shape, else the main image. */
function heroOf(p, tall, sq, g) {
  return (
    p.hero ||
    (!tall && !sq && (p.tiles ? g[0] : g[4])) ||
    (sq && g[0]) ||
    p.image ||
    ''
  );
}

/* The poster tile: dedicated poster, else the main image for collage
   layouts (wide panels only). */
function posterOf(p, lang, tall, g) {
  if (p.pnPoster) return p.pnPoster;
  if (p.poster) return posterSrc(p.poster, lang);
  return (!!(p.tiles || g.length >= 3) && !tall && p.image) || '';
}

const WAVE_HEIGHTS = [6, 12, 20, 9, 16, 26, 14, 8, 22, 30, 18, 10, 24, 15, 7, 19, 28, 12, 9, 17, 23, 11, 6, 14, 21, 27, 13, 8, 16, 10];

const Wave = memo(function Wave() {
  return (
    <svg className="h-[30%] flex-1 fill-[rgba(244,241,234,.85)]" viewBox="0 0 180 32" aria-hidden="true">
      {WAVE_HEIGHTS.map((h, i) => (
        <rect key={i} x={i * 6} y={16 - h / 2} width="3" height={h} rx="1.5" />
      ))}
    </svg>
  );
});

function Arrow() {
  return (
    <svg className="h-[1.05em] w-[1.05em] fill-none stroke-current stroke-[1.2] transition-transform duration-[.6s] ease-e group-hover:translate-x-[5px] rtl:scale-x-[-1] rtl:group-hover:[transform:scaleX(-1)_translateX(5px)]" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

/* Card thumbnail: the picked still, or the branded plate when the
   project has no image for that slot. */
function ThumbImage({ src }) {
  return src ? (
    <Image
      quality={90}
      fill
      sizes="(max-width: 900px) 46vw, 22vw"
      className="object-cover transition-transform duration-[1.2s] ease-e group-hover:scale-[1.04]"
      src={mp(src)}
      alt=""
    />
  ) : (
    <span className="absolute inset-0 grid place-content-center justify-items-center gap-[1.4em] overflow-hidden bg-ink-2" aria-hidden="true">
      <span className="pointer-events-none absolute inset-[-50%] z-0 animate-grain opacity-[.045] [background-image:var(--grain)]" />
    </span>
  );
}

function PlainImage({ src }) {
  return <Image quality={90} fill sizes="(max-width: 900px) 46vw, 22vw" className="object-cover" src={mp(src)} alt="" />;
}

/* One card in the row under a panel: thumbnail + labelled caption. */
function CardLink({ label, to, tall, sq, children }) {
  return (
    <a
      className={`group flex flex-col gap-[.75em] text-paper max-[900px]:[scroll-snap-align:start] ${
        tall ? 'max-[900px]:flex-[0_0_min(40%,200px)]' : 'max-[900px]:flex-[0_0_min(46%,260px)]'
      }`}
      href={to}
    >
      <span className={`relative block ${tall ? 'aspect-[9/16]' : sq ? 'aspect-square' : 'aspect-video'} overflow-hidden bg-ink-2 outline-1 outline-dashed [outline-offset:-6px] outline-[rgba(244,241,234,.22)]`}>{children}</span>
      <span className="flex items-center gap-[.9em] text-[clamp(.82rem,.95vw,.95rem)] font-semibold [direction:ltr]">
        <span>{label}</span>
        <i aria-hidden="true" className={`relative min-w-[30px] flex-1 bg-[rgba(244,241,234,.45)] after:absolute after:end-0 after:-top-[3.5px] after:h-[7px] after:w-[7px] after:rotate-45 after:border-e after:border-t after:border-[rgba(244,241,234,.7)] after:content-[''] h-px group-hover:bg-red`} />
      </span>
    </a>
  );
}

/* The stills collage card: up to four unused gallery frames in a grid. */
function StillsCard({ p, g, used, tall, sq, href, lang }) {
  let st = p.stills ? p.stills.slice(0, 4) : [];
  if (!p.stills) {
    for (let i = 0; i < g.length && st.length < 4; i += 1) if (!used.has(g[i])) st.push(g[i]);
    if (st.length < 4) {
      for (let j = 0; j < g.length && st.length < 4; j += 1) {
        if (st.indexOf(g[j]) < 0) st.push(g[j]);
      }
    }
  }
  const n = st.length;
  const gridCols = n === 1 ? 'grid-cols-1' : n === 2 ? 'grid-cols-2' : n === 3 ? 'grid-cols-[1.4fr_1fr]' : 'grid-cols-2';
  const gridRows = n === 1 ? 'grid-rows-1' : 'grid-rows-2';
  return (
    <a
      className={`group flex flex-col gap-[.75em] text-paper max-[900px]:[scroll-snap-align:start] ${
        tall ? 'max-[900px]:flex-[0_0_min(40%,200px)]' : 'max-[900px]:flex-[0_0_min(46%,260px)]'
      }`}
      href={href + '#stills'}
    >
      <span className={`relative block ${tall ? 'aspect-[9/16]' : sq ? 'aspect-square' : 'aspect-video'} overflow-hidden bg-ink-2 grid ${gridCols} ${gridRows} gap-[3px] p-0`}>
        {st.map((s, index) => (
          <span key={s + index} className={`relative block h-full overflow-hidden ${n === 2 && index === 0 ? 'row-span-2' : ''}`}>
            <Image
              quality={90}
              fill
              sizes="(max-width: 900px) 46vw, 22vw"
              className={`object-cover ${sq ? 'bg-black object-contain' : ''}`}
              src={mp(s)}
              alt=""
            />
          </span>
        ))}
      </span>
      <span className="flex items-center gap-[.9em] text-[clamp(.82rem,.95vw,.95rem)] font-semibold [direction:ltr]">
        <span>{kindText(p, 'stills', lang)}</span>
        <i aria-hidden="true" className={`relative min-w-[30px] flex-1 bg-[rgba(244,241,234,.45)] after:absolute after:end-0 after:-top-[3.5px] after:h-[7px] after:w-[7px] after:rotate-45 after:border-e after:border-t after:border-[rgba(244,241,234,.7)] after:content-[''] h-px group-hover:bg-red`} />
      </span>
    </a>
  );
}

/* The row of cards under a panel. Each card is only drawn when the
   project actually has that material; `pick` hands out gallery frames
   that the hero/poster tiles have not already used. */
function panelCards({ p, lang, href, hero, g, tall, sq, pick, used }) {
  const cards = [];

  if (p.promo) {
    cards.push(
      <CardLink key="promo" label={txt(actionLabels.promo, lang)} to={href + '#promo'} tall={tall} sq={sq}>
        {p.promoImg ? (
          <PlainImage src={p.promoImg} />
        ) : (
          <ThumbImage src={pick(g.slice(1).concat(p.tiles || [], [hero])) || hero} />
        )}
        <span className="absolute inset-0 m-auto h-[42px] w-[42px] rounded-full border-[1.5px] border-[rgba(244,241,234,.85)] bg-[rgba(11,11,12,.35)] after:absolute after:left-[52%] after:top-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:border-y-[7px] after:border-l-[11px] after:border-y-transparent after:border-l-paper after:content-['']" aria-hidden="true" />
      </CardLink>
    );
  }

  const reelsOnly = p.episodeReels && (p.episodes || []).length > 1;

  if ((p.embed || p.watch) && !reelsOnly) {
    cards.push(
      <CardLink key="watch" label={kindText(p, 'watch', lang)} to={href + '#film'} tall={tall} sq={sq}>
        {p.watchImg ? (
          <PlainImage src={p.watchImg} />
        ) : (
          <>
            <ThumbImage src={pick(g.slice(2).concat(p.tiles || [], [p.image, hero]))} />
            <span className="absolute inset-0 m-auto h-[42px] w-[42px] rounded-full border-[1.5px] border-[rgba(244,241,234,.85)] bg-[rgba(11,11,12,.35)] after:absolute after:left-[52%] after:top-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:border-y-[7px] after:border-l-[11px] after:border-y-transparent after:border-l-paper after:content-['']" aria-hidden="true" />
          </>
        )}
      </CardLink>
    );
  }

  if (reelsOnly) {
    p.episodes.forEach((ep, i) => {
      cards.push(
        <CardLink key={`ep-${i}`} label={txt(ep.title, lang)} to={href + (ep.poster ? `#episode-${i}` : '#episodes')} tall={tall} sq={sq}>
          {ep.poster ? <PlainImage src={ep.poster} /> : <ThumbImage src="" />}
        </CardLink>
      );
    });
  } else if ((p.episodes || []).length) {
    const ep = p.epsImg || (p.episodes.filter((e) => e.poster)[0] || {}).poster;
    cards.push(
      <CardLink key="episodes" label={kindText(p, 'eps', lang)} to={href + '#episodes'} tall={tall} sq={sq}>
        {ep ? <PlainImage src={ep} /> : <ThumbImage src="" />}
      </CardLink>
    );
  }

  if (g.length || p.stills) {
    cards.push(
      <StillsCard key="stills" p={p} g={g} used={used} tall={tall} sq={sq} href={href} lang={lang} />
    );
  }

  if (p.soundtrack) {
    const n = (p.soundtrack.tracks || []).length;
    cards.push(
      <CardLink key="ost" label={txt(actionLabels.soundtrack, lang)} to={href + '#score'} tall={tall} sq={sq}>
        {(p.soundtrack.card || p.soundtrack.cover) && (
          <Image
            quality={90}
            fill
            sizes="(max-width: 900px) 46vw, 22vw"
            className="object-cover brightness-[.62]"
            src={mp(p.soundtrack.card || p.soundtrack.cover)}
            alt=""
          />
        )}
        <span className="absolute inset-0 flex items-center gap-[10px] px-[6%]">
          <span
            className="relative m-0 grid h-[clamp(36px,3.4vw,52px)] w-[clamp(36px,3.4vw,52px)] flex-none place-items-center rounded-full border-2 border-[rgba(244,241,234,.85)] bg-[rgba(11,11,12,.25)]"
            aria-hidden="true"
          >
            <svg className="ms-[14%] h-[38%] w-[38%] fill-paper" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
          </span>
          <Wave />
          {n > 0 && (
            <span className="whitespace-nowrap text-[.72rem] tracking-[.06em] text-paper">
              {n} {txt(panelLabels.tracks, lang)}
            </span>
          )}
        </span>
      </CardLink>
    );
  }

  return cards;
}

function PanelPoster({ poster, href, title, lang }) {
  return (
    <a
      className="group/poster relative block cursor-zoom-in self-center overflow-hidden border-2 border-red bg-ink-2 shadow-[0_0_0_1px_rgba(196,16,29,.35),0_0_34px_rgba(196,16,29,.38)] [grid-area:poster] max-[900px]:justify-self-stretch max-[900px]:self-center max-[900px]:border-[1.5px] max-[900px]:shadow-[0_0_0_1px_rgba(196,16,29,.3),0_0_22px_rgba(196,16,29,.35)]"
      href={mp(poster)}
      data-lb=""
      aria-label={`${title} — ${txt(actionLabels.poster, lang)}`}
    >
      <Image
        quality={90}
        width={600}
        height={850}
        sizes="(max-width: 900px) 42vw, 27vw"
        className="block h-auto max-h-[min(78vh,720px)] w-full object-contain transition-transform duration-[1.2s] ease-e group-hover/poster:scale-[1.03]"
        src={mp(poster)}
        alt=""
      />
    </a>
  );
}

function PanelText({ title, href, meta, desc, role, lang, showCta = true }) {
  return (
    <div className="self-center [direction:inherit] [grid-area:tx] max-[900px]:self-start rtl:[direction:rtl]">
      <h3 className="m-0 font-display text-[clamp(1.9rem,3.6vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-.01em] text-paper rtl:font-ar rtl:leading-[1.25] rtl:tracking-normal max-[900px]:!text-[clamp(1.7rem,7vw,2.4rem)]">
        <a href={href}>{title}</a>
      </h3>
      <span
        aria-hidden="true"
        className="block h-[3px] w-[clamp(70px,7vw,112px)] bg-red [margin:clamp(14px,1.6vw,22px)_0_clamp(12px,1.3vw,18px)]"
      />
      {meta.length > 0 && (
        <p className="m-0 mb-[clamp(18px,2vw,30px)] text-[clamp(.9rem,1.05vw,1.05rem)] tracking-[.04em] text-[#8fc6d6] rtl:tracking-normal">
          {meta[0]}
          {meta.length > 1 && (
            <span className="mx-[.35em] text-[.8em] opacity-80">••</span>
          )}
          {meta.length > 1 && meta[1]}
        </p>
      )}
      {desc && (
        <>
          <h4 className="m-0 mb-[.7em] flex items-center gap-[.9em] text-[clamp(1rem,1.2vw,1.2rem)] font-bold text-paper rtl:font-ar">
            {txt(panelLabels.about, lang)}
            <i aria-hidden="true" className="block h-[2px] w-[clamp(50px,5vw,84px)] bg-red" />
          </h4>
          <p className="m-0 max-w-[54ch] text-[clamp(.92rem,1vw,1.02rem)] leading-[1.85] text-t-70 rtl:leading-[2]">
            {desc}
          </p>
        </>
      )}
      {role && (
        <p className="mt-[1.1em] mb-0 text-[.72rem] uppercase tracking-[.16em] text-red-tx rtl:text-[.9rem] rtl:normal-case rtl:tracking-normal">
          {role}
        </p>
      )}
      {showCta && (
        <a className={`group relative isolate inline-flex items-center gap-[.85em] overflow-hidden border-[1.5px] border-red px-[1.7em] py-[1em] font-display text-[.76rem] font-semibold uppercase tracking-[.2em] text-paper [font-stretch:112%] transition-colors duration-400 rtl:font-ar rtl:tracking-normal after:absolute after:inset-0 after:-z-10 after:origin-left after:scale-x-0 after:bg-red after:content-[''] after:transition-transform after:duration-500 after:ease-e hover:after:scale-x-100 rtl:after:origin-right mt-[clamp(18px,2vw,28px)]`} href={href}>
          {txt(actionLabels.view, lang)}
          <Arrow />
        </a>
      )}
    </div>
  );
}

function PanelHero({ href, hero, tall, sq, plainFrame }) {
  return (
    <a
      className="group/hero block self-center [grid-area:hero] [filter:drop-shadow(0_0_22px_rgba(196,16,29,.45))] max-[900px]:self-center max-[900px]:[filter:drop-shadow(0_0_14px_rgba(196,16,29,.45))]"
      href={href}
      tabIndex="-1"
      aria-hidden="true"
    >
      <span className={`group/hero relative block overflow-hidden bg-red p-[2px] [direction:ltr] ${tall ? 'aspect-[9/16] w-[min(100%,calc(min(78vh,640px)*9/16))] mx-auto' : sq ? 'aspect-square' : 'aspect-video'}${plainFrame ? '' : ` ${tall ? '[clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]' : sq ? '[clip-path:polygon(9%_0,100%_0,100%_100%,0_100%)]' : '[clip-path:polygon(7%_0,100%_0,100%_100%,0_100%)]'}`}`}>
        {hero ? (
          <Image
            quality={90}
            fill
            sizes="(max-width: 900px) 92vw, 46vw"
            className="object-cover transition-transform duration-[1.4s] ease-e group-hover/hero:scale-[1.03]"
            src={mp(hero)}
            alt=""
          />
        ) : (
          <span className="absolute inset-0 grid place-content-center justify-items-center gap-[1.4em] overflow-hidden bg-ink-2" aria-hidden="true">
            <span className="pointer-events-none absolute inset-[-50%] z-0 animate-grain opacity-[.045] [background-image:var(--grain)]" />
          </span>
        )}
      </span>
    </a>
  );
}

/* Memoized: sorting only reorders panels (same keys/props), so a sort
   toggle moves the existing DOM instead of re-rendering every panel. */
export const WorkPanel = memo(function WorkPanel({ p, lang }) {
  const title = p.title[lang] || p.title.en;
  const cat = (p.category && (p.category[lang] || p.category.en)) || '';
  const role = (p.role && (p.role[lang] || p.role.en)) || '';
  const desc = (p.desc && (p.desc[lang] || p.desc.en)) || '';
  const href = hrefOf(p, lang);
  const g = p.gallery || [];
  const tall = isTall(p);
  const sq = isSquare(p);
  const hero = heroOf(p, tall, sq, g);
  /* Support panels show only details (left) + film frame (right) — no poster tile
     and no "From the Work" cards row. `txHero` projects (e.g. Qatar Charity) get
     the same details-left/film-right layout and no cards row. Episode-reel
     projects (Qatar Museums) show only details + the episode reels row. */
  const support = p.division === 'support';
  const poster = support || p.txHero || p.episodeReels ? '' : posterOf(p, lang, tall, g);
  const noPoster = !poster;
  const plainFrame = p.division === 'post' || p.division === 'support';

  const used = new Set(hero ? [hero] : []);
  const pick = (list) => {
    for (const s of list) {
      if (s && !used.has(s)) {
        used.add(s);
        return s;
      }
    }
    return '';
  };

  const cards = support || p.txHero ? [] : panelCards({ p, lang, href, hero, g, tall, sq, pick, used });
  const meta = [cat, yearOf(p)].filter(Boolean);

  return (
    <article
      className={`relative grid border-b border-hair-soft py-[clamp(48px,6vw,96px)] [direction:ltr] gap-x-[clamp(20px,2.6vw,44px)] gap-y-[clamp(22px,2.6vw,40px)] max-[900px]:gap-x-[14px] max-[900px]:gap-y-[26px] max-[900px]:py-[clamp(40px,9vw,64px)] ${p.episodeReels ? "[grid-template-columns:minmax(0,1fr)] [grid-template-areas:'tx'_'row']" : noPoster ? (tall ? "[grid-template-columns:minmax(0,62fr)_minmax(0,38fr)] [grid-template-areas:'tx_hero'_'row_row'] max-[900px]:[grid-template-columns:1fr] max-[900px]:[grid-template-areas:'hero'_'tx'_'row']" : sq ? "[grid-template-columns:minmax(0,55fr)_minmax(0,45fr)] [grid-template-areas:'tx_hero'_'row_row'] max-[900px]:[grid-template-columns:1fr] max-[900px]:[grid-template-areas:'hero'_'tx'_'row']" : "[grid-template-columns:minmax(0,40fr)_minmax(0,60fr)] [grid-template-areas:'tx_hero'_'row_row'] max-[900px]:[grid-template-columns:1fr] max-[900px]:[grid-template-areas:'hero'_'tx'_'row']") : (tall ? "[grid-template-columns:minmax(0,27fr)_minmax(0,46fr)_minmax(0,27fr)] [grid-template-areas:'poster_tx_hero'_'row_row_row'] max-[900px]:[grid-template-columns:minmax(0,1fr)_minmax(0,1fr)] max-[900px]:[grid-template-areas:'poster_hero'_'tx_tx'_'row_row']" : sq ? "[grid-template-columns:minmax(0,27fr)_minmax(0,38fr)_minmax(0,35fr)] [grid-template-areas:'poster_tx_hero'_'row_row_row'] max-[900px]:[grid-template-columns:minmax(0,42fr)_minmax(0,58fr)] max-[900px]:[grid-template-areas:'poster_hero'_'tx_tx'_'row_row']" : "[grid-template-columns:minmax(0,27fr)_minmax(0,33fr)_minmax(0,40fr)] [grid-template-areas:'poster_tx_hero'_'row_row_row'] max-[900px]:[grid-template-columns:minmax(0,34fr)_minmax(0,66fr)] max-[900px]:[grid-template-areas:'poster_hero'_'tx_tx'_'row_row']")}`}
    >
      {poster && <PanelPoster poster={poster} href={href} title={title} lang={lang} />}
      <PanelText title={title} href={href} meta={meta} desc={desc} role={role} lang={lang} showCta={!p.episodeReels} />
      {!p.episodeReels && <PanelHero href={href} hero={hero} tall={tall} sq={sq} plainFrame={plainFrame} />}
      {cards.length > 0 && (
        <div className="[direction:ltr] [grid-area:row]">
          <h4 className="m-0 mb-[1em] flex items-center gap-[.9em] text-[clamp(1rem,1.2vw,1.2rem)] font-bold text-paper rtl:font-ar">
            {txt(panelLabels.more, lang)}
            <i aria-hidden="true" className="block h-[2px] w-[clamp(50px,5vw,84px)] bg-red" />
          </h4>
          <div
            className={`grid gap-[clamp(12px,1.6vw,26px)] [direction:ltr] ${
              cards.length === 1 ? 'grid-cols-[minmax(0,1fr)_repeat(3,minmax(0,1fr))]' : 'grid-cols-4'
            } max-[900px]:flex max-[900px]:gap-[14px] max-[900px]:overflow-x-auto max-[900px]:pb-[6px] max-[900px]:[scroll-snap-type:x_mandatory] max-[900px]:[scrollbar-width:none] max-[900px]:mx-[calc(-1*var(--pad,20px))] max-[900px]:px-[var(--pad,20px)] max-[900px]:[scroll-padding-inline:var(--pad,20px)]`}
          >
            {cards}
          </div>
        </div>
      )}
    </article>
  );
});

export default WorkPanel;
