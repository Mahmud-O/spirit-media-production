'use client';

import Image from 'next/image';
import { SPIRIT_WORKS, SPIRIT_DIVISIONS } from '@/content/work-data';
import {
  wrap as workWrap,
  d2,
  d3,
  lab as wlab,
  labGold,
  body as wbody,
  cta,
  ctaArrow,
  acts as actsCls,
  act as actCls,
  plate as plateCls,
  plateN as plateNumber,
  plateRing,
} from '@/components/workUi';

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
const plateNo = (p) =>
  yearOf(p) ? String(yearOf(p)).slice(-2) : p.division === 'post' ? '02' : '03';
const hrefOf = (p, l) => `/${l}/work/${encodeURIComponent(p.id)}`;

const KINDS = {
  doc: { watch: ['Watch the Documentary', 'مشاهدة الفيلم الوثائقي'], sum: ['Documentary Summary', 'ملخص الفيلم الوثائقي'], stills: ['Stills from the Documentary', 'صور من الفيلم الوثائقي'], eps: ['Episodes', 'الحلقات'] },
  drama: { watch: ['Watch the Docudrama', 'مشاهدة الدراما الوثائقية'], sum: ['Docudrama Summary', 'ملخص الدراما الوثائقية'], stills: ['Stills from the Docudrama', 'صور من الدراما الوثائقية'], eps: ['Episodes', 'الحلقات'] },
  series: { watch: ['Watch the Series', 'مشاهدة السلسلة'], sum: ['Series Summary', 'ملخص السلسلة'], stills: ['Stills from the Series', 'صور من السلسلة'], eps: ['Episodes', 'الحلقات'] },
  prog: { watch: ['Watch the Programme', 'مشاهدة البرنامج'], sum: ['Programme Summary', 'ملخص البرنامج'], stills: ['Stills from the Programme', 'صور من البرنامج'], eps: ['Episodes', 'الحلقات'] },
  reel: { watch: ['Watch the Showreel', 'مشاهدة الشوريل'], sum: ['About the Showreel', 'عن الشوريل'], stills: ['Stills from the Showreel', 'صور من الشوريل'], eps: ['Pieces', 'الأجزاء'] },
  ad: { watch: ['Watch the Commercial', 'مشاهدة الإعلان'], sum: ['About the Commercial', 'عن الإعلان'], stills: ['Stills from the Commercial', 'صور من الإعلان'], eps: ['Spots', 'الإعلانات'] },
  corp: { watch: ['Watch the Corporate Film', 'مشاهدة الفيلم المؤسسي'], sum: ['About the Film', 'عن الفيلم'], stills: ['Stills from the Film', 'صور من الفيلم'], eps: ['Films', 'الأفلام'] },
  exhib: { watch: ['Watch the Films', 'مشاهدة الأفلام'], sum: ['About the Films', 'عن الأفلام'], stills: ['Stills from the Films', 'صور من الأفلام'], eps: ['The Films', 'الأفلام'] },
  short: { watch: ['Watch the Short Film', 'مشاهدة الفيلم القصير'], sum: ['Film Summary', 'ملخص الفيلم'], stills: ['Stills from the Film', 'صور من الفيلم'], eps: ['Episodes', 'الحلقات'] },
  film: { watch: ['Watch the Film', 'مشاهدة الفيلم'], sum: ['Film Summary', 'ملخص الفيلم'], stills: ['Stills from the Film', 'صور من الفيلم'], eps: ['Episodes', 'الحلقات'] },
};
const kindOf = (p) => {
  if (p?.kind && KINDS[p.kind]) return p.kind;
  const c = ((p?.category && p.category.en) || '').toLowerCase();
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
};
const K = (p, key, l) => {
  const v = KINDS[kindOf(p)][key];
  return l === 'ar' ? v[1] : v[0];
};

const T = {
  view: { en: 'View Project', ar: 'تفاصيل المشروع' },
  aProm: { en: 'The Promo', ar: 'البرومو' },
  aPost: { en: 'The Poster', ar: 'البوستر' },
  aOst: { en: 'Soundtrack', ar: 'الموسيقى التصويرية' },
};
const P = {
  about: { en: 'About the Work', ar: 'عن العمل' },
  more: { en: 'From the Work', ar: 'من العمل' },
  tracks: { en: 'tracks', ar: 'مقطوعة' },
};

const WAVE_HEIGHTS = [6, 12, 20, 9, 16, 26, 14, 8, 22, 30, 18, 10, 24, 15, 7, 19, 28, 12, 9, 17, 23, 11, 6, 14, 21, 27, 13, 8, 16, 10];

function Wave() {
  return (
    <svg className="h-[30%] flex-1 fill-[rgba(244,241,234,.85)]" viewBox="0 0 180 32" aria-hidden="true">
      {WAVE_HEIGHTS.map((h, i) => (
        <rect key={i} x={i * 6} y={16 - h / 2} width="3" height={h} rx="1.5" />
      ))}
    </svg>
  );
}

const grain =
  'pointer-events-none absolute inset-[-50%] z-0 animate-grain opacity-[.045] [background-image:var(--grain)]';

const pnPlayCls =
  "absolute inset-0 m-auto h-[42px] w-[42px] rounded-full border-[1.5px] border-[rgba(244,241,234,.85)] bg-[rgba(11,11,12,.35)] after:absolute after:left-[52%] after:top-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:border-y-[7px] after:border-l-[11px] after:border-y-transparent after:border-l-paper after:content-['']";

const pnCapCls =
  'flex items-center gap-[.9em] text-[clamp(.82rem,.95vw,.95rem)] font-semibold [direction:ltr]';
const pnCapRule =
  "relative min-w-[30px] flex-1 bg-[rgba(244,241,234,.45)] after:absolute after:end-0 after:-top-[3.5px] after:h-[7px] after:w-[7px] after:rotate-45 after:border-e after:border-t after:border-[rgba(244,241,234,.7)] after:content-['']";

/* Literal strings only: Tailwind scans source text, so interpolated
   arbitrary values would never be generated. */
function panelGrid(tall, sq, noPoster) {
  if (noPoster) {
    if (tall)
      return "[grid-template-columns:minmax(0,62fr)_minmax(0,38fr)] [grid-template-areas:'tx_hero'_'row_row'] max-[900px]:[grid-template-columns:1fr] max-[900px]:[grid-template-areas:'hero'_'tx'_'row']";
    if (sq)
      return "[grid-template-columns:minmax(0,55fr)_minmax(0,45fr)] [grid-template-areas:'tx_hero'_'row_row'] max-[900px]:[grid-template-columns:1fr] max-[900px]:[grid-template-areas:'hero'_'tx'_'row']";
    return "[grid-template-columns:minmax(0,40fr)_minmax(0,60fr)] [grid-template-areas:'tx_hero'_'row_row'] max-[900px]:[grid-template-columns:1fr] max-[900px]:[grid-template-areas:'hero'_'tx'_'row']";
  }
  if (tall)
    return "[grid-template-columns:minmax(0,27fr)_minmax(0,46fr)_minmax(0,27fr)] [grid-template-areas:'poster_tx_hero'_'row_row_row'] max-[900px]:[grid-template-columns:minmax(0,1fr)_minmax(0,1fr)] max-[900px]:[grid-template-areas:'poster_hero'_'tx_tx'_'row_row']";
  if (sq)
    return "[grid-template-columns:minmax(0,27fr)_minmax(0,38fr)_minmax(0,35fr)] [grid-template-areas:'poster_tx_hero'_'row_row_row'] max-[900px]:[grid-template-columns:minmax(0,42fr)_minmax(0,58fr)] max-[900px]:[grid-template-areas:'poster_hero'_'tx_tx'_'row_row']";
  return "[grid-template-columns:minmax(0,27fr)_minmax(0,33fr)_minmax(0,40fr)] [grid-template-areas:'poster_tx_hero'_'row_row_row'] max-[900px]:[grid-template-columns:minmax(0,34fr)_minmax(0,66fr)] max-[900px]:[grid-template-areas:'poster_hero'_'tx_tx'_'row_row']";
}

const mp = (path) =>
  !path || path.startsWith('/') || /^https?:\/\//i.test(path) ? path : `/${path}`;

function Arrow() {
  return (
    <svg className={ctaArrow} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

function WorkPanel({ p, lang }) {
  const title = p.title[lang] || p.title.en;
  const cat = (p.category && (p.category[lang] || p.category.en)) || '';
  const role = (p.role && (p.role[lang] || p.role.en)) || '';
  const desc = (p.desc && (p.desc[lang] || p.desc.en)) || '';
  const href = hrefOf(p, lang);
  const g = p.gallery || [];
  const tall = isTall(p);
  const sq = isSquare(p);
  const collageType = !!(p.tiles || g.length >= 3);
  const hero =
    p.hero ||
    (!tall && !sq && (p.tiles ? g[0] : g[4])) ||
    (sq && g[0]) ||
    p.image ||
    '';
  const poster = p.pnPoster
    ? p.pnPoster
    : p.poster
      ? posterSrc(p.poster, lang)
      : (collageType && !tall && p.image) || '';

  const used = {};
  if (hero) used[hero] = 1;
  const pick = (list) => {
    for (let i = 0; i < list.length; i += 1) {
      if (list[i] && !used[list[i]]) {
        used[list[i]] = 1;
        return list[i];
      }
    }
    return '';
  };

  const noPoster = !poster;
  const plainFrame = p.division === 'post' || p.division === 'support';

  const heroClip = tall
    ? '[clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]'
    : sq
      ? '[clip-path:polygon(9%_0,100%_0,100%_100%,0_100%)]'
      : '[clip-path:polygon(7%_0,100%_0,100%_100%,0_100%)]';

  const heroInCls =
    `group/hero relative block overflow-hidden bg-red p-[2px] [direction:ltr] ` +
    (tall
      ? 'aspect-[9/16] w-[min(100%,calc(min(78vh,640px)*9/16))] mx-auto'
      : sq
        ? 'aspect-square'
        : 'aspect-video') +
    (plainFrame ? '' : ` ${heroClip}`);

  const thumbAspect = tall ? 'aspect-[9/16]' : sq ? 'aspect-square' : 'aspect-video';
  const thumbBase =
    `relative block ${thumbAspect} overflow-hidden bg-ink-2 outline-1 outline-dashed ` +
    '[outline-offset:-6px] outline-[rgba(244,241,234,.22)]';

  const imgEl = (src) =>
    src ? (
      <Image
        fill
        sizes="(max-width: 900px) 46vw, 22vw"
        className="object-cover transition-transform duration-[1.2s] ease-e group-hover:scale-[1.04]"
        src={mp(src)}
        alt=""
      />
    ) : (
      <span className={plateCls} aria-hidden="true">
        <span className={grain} />
      </span>
    );

  const plain = (src) => (
    <Image fill sizes="(max-width: 900px) 46vw, 22vw" className="object-cover" src={mp(src)} alt="" />
  );

  const cards = [];
  const card = (cls, label, to, inner, ext) => {
    cards.push(
      <a
        key={cls + label}
        className={`group flex flex-col gap-[.75em] text-paper max-[900px]:[scroll-snap-align:start] ${
          tall ? 'max-[900px]:flex-[0_0_min(40%,200px)]' : 'max-[900px]:flex-[0_0_min(46%,260px)]'
        } ${cls}`}
        href={to}
        {...(ext ? { target: '_blank', rel: 'noopener' } : {})}
      >
        <span className={thumbBase}>{inner}</span>
        <span className={pnCapCls}>
          <span>{label}</span>
          <i aria-hidden="true" className={`${pnCapRule} h-px group-hover:bg-red`} />
        </span>
      </a>
    );
  };

  if (p.promo) {
    card(
      '',
      T.aProm[lang],
      p.promo,
      <>
        {imgEl(pick(g.slice(1).concat(p.tiles || [], [hero])))}
        <span className={pnPlayCls} aria-hidden="true" />
      </>,
      true
    );
  }
  if (p.embed || p.watch) {
    card(
      '',
      K(p, 'watch', lang),
      href + '#film',
      p.watchImg ? (
        plain(p.watchImg)
      ) : (
        <>
          {imgEl(pick(g.slice(2).concat(p.tiles || [], [p.image, hero])))}
          <span className={pnPlayCls} aria-hidden="true" />
        </>
      )
    );
  }
  if ((p.episodes || []).length) {
    const ep = p.epsImg || (p.episodes.filter((e) => e.poster)[0] || {}).poster;
    card(
      '',
      K(p, 'eps', lang),
      href + '#episodes',
      ep ? (
        <Image fill sizes="(max-width: 900px) 46vw, 22vw" className="object-cover" src={mp(ep)} alt="" />
      ) : (
        imgEl('')
      )
    );
  }
  if (g.length || p.stills) {
    let st = p.stills ? p.stills.slice(0, 4) : [];
    if (!p.stills) {
      for (let i = 0; i < g.length && st.length < 4; i += 1) if (!used[g[i]]) st.push(g[i]);
      if (st.length < 4) {
        for (let j = 0; j < g.length && st.length < 4; j += 1) {
          if (st.indexOf(g[j]) < 0) st.push(g[j]);
        }
      }
    }
    const n = st.length;
    const gridCols = n === 1 ? 'grid-cols-1' : n === 2 ? 'grid-cols-2' : n === 3 ? 'grid-cols-[1.4fr_1fr]' : 'grid-cols-2';
    const gridRows = n === 1 ? 'grid-rows-1' : 'grid-rows-2';
    const stillImg = (s, index) => (
      <span key={s + index} className={`relative block h-full overflow-hidden ${n === 2 && index === 0 ? 'row-span-2' : ''}`}>
        <Image
          fill
          sizes="(max-width: 900px) 46vw, 22vw"
          className={`object-cover ${sq ? 'bg-black object-contain' : ''}`}
          src={mp(s)}
          alt=""
        />
      </span>
    );
    cards.push(
      <a
        key="stills"
        className={`group flex flex-col gap-[.75em] text-paper max-[900px]:[scroll-snap-align:start] ${
          tall ? 'max-[900px]:flex-[0_0_min(40%,200px)]' : 'max-[900px]:flex-[0_0_min(46%,260px)]'
        }`}
        href={href + '#stills'}
      >
        <span
          className={`relative block ${thumbAspect} overflow-hidden bg-ink-2 grid ${gridCols} ${gridRows} gap-[3px] p-0`}
        >
          {st.map(stillImg)}
        </span>
        <span className={pnCapCls}>
          <span>{K(p, 'stills', lang)}</span>
          <i aria-hidden="true" className={`${pnCapRule} h-px group-hover:bg-red`} />
        </span>
      </a>
    );
  }
  if (p.soundtrack) {
    const n = (p.soundtrack.tracks || []).length;
    card(
      '',
      T.aOst[lang],
      href + '#score',
      <>
        {p.soundtrack.cover && (
          <Image
            fill
            sizes="(max-width: 900px) 46vw, 22vw"
            className="object-cover brightness-[.62]"
            src={mp(p.soundtrack.cover)}
            alt=""
          />
        )}
        <span className="absolute inset-0 flex items-center gap-[10px] px-[6%]">
          <span
            className="relative m-0 h-[clamp(36px,3.4vw,52px)] w-[clamp(36px,3.4vw,52px)] flex-none rounded-full border-2 border-[rgba(244,241,234,.85)] bg-[rgba(11,11,12,.25)]"
            aria-hidden="true"
          />
          <Wave />
          {n > 0 && (
            <span className="whitespace-nowrap text-[.72rem] tracking-[.06em] text-paper">
              {n} {P.tracks[lang]}
            </span>
          )}
        </span>
      </>
    );
  }

  const meta = [cat, yearOf(p)].filter(Boolean);

  return (
    <article
      className={`relative grid border-b border-hair-soft py-[clamp(48px,6vw,96px)] [direction:ltr] gap-x-[clamp(20px,2.6vw,44px)] gap-y-[clamp(22px,2.6vw,40px)] max-[900px]:gap-x-[14px] max-[900px]:gap-y-[26px] max-[900px]:py-[clamp(40px,9vw,64px)] ${panelGrid(tall, sq, noPoster)}`}
    >
      {poster && (
        <a
          className="group/poster relative block cursor-zoom-in self-center overflow-hidden border-2 border-red bg-ink-2 shadow-[0_0_0_1px_rgba(196,16,29,.35),0_0_34px_rgba(196,16,29,.38)] [grid-area:poster] max-[900px]:justify-self-stretch max-[900px]:self-center max-[900px]:border-[1.5px] max-[900px]:shadow-[0_0_0_1px_rgba(196,16,29,.3),0_0_22px_rgba(196,16,29,.35)]"
          href={mp(poster)}
          data-lb=""
          aria-label={`${title} — ${T.aPost[lang]}`}
        >
          <Image
            width={600}
            height={850}
            sizes="(max-width: 900px) 42vw, 27vw"
            className="block h-auto max-h-[min(78vh,720px)] w-full object-contain transition-transform duration-[1.2s] ease-e group-hover/poster:scale-[1.03]"
            src={mp(poster)}
            alt=""
          />
        </a>
      )}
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
              {P.about[lang]}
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
        <a className={`${cta} mt-[clamp(18px,2vw,28px)]`} href={href}>
          {T.view[lang]}
          <Arrow />
        </a>
      </div>
      <a
        className="group/hero block self-center [grid-area:hero] [filter:drop-shadow(0_0_22px_rgba(196,16,29,.45))] max-[900px]:self-center max-[900px]:[filter:drop-shadow(0_0_14px_rgba(196,16,29,.45))]"
        href={href}
        tabIndex="-1"
        aria-hidden="true"
      >
        <span className={heroInCls}>
          {hero ? (
            <Image
              fill
              sizes="(max-width: 900px) 92vw, 46vw"
              className="object-cover transition-transform duration-[1.4s] ease-e group-hover/hero:scale-[1.03]"
              src={mp(hero)}
              alt=""
            />
          ) : (
            <span className={plateCls} aria-hidden="true">
              <span className={grain} />
            </span>
          )}
        </span>
      </a>
      {cards.length > 0 && (
        <div className="[direction:ltr] [grid-area:row]">
          <h4 className="m-0 mb-[1em] flex items-center gap-[.9em] text-[clamp(1rem,1.2vw,1.2rem)] font-bold text-paper rtl:font-ar">
            {P.more[lang]}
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
}

const bandScrim =
  '[background-image:linear-gradient(to_right,rgba(11,11,12,.93)_0%,rgba(11,11,12,.80)_28%,rgba(11,11,12,.34)_54%,rgba(11,11,12,0)_76%),linear-gradient(to_top,rgba(11,11,12,.80)_0%,rgba(11,11,12,0)_58%)] ' +
  'rtl:[background-image:linear-gradient(to_left,rgba(11,11,12,.93)_0%,rgba(11,11,12,.80)_28%,rgba(11,11,12,.34)_54%,rgba(11,11,12,0)_76%),linear-gradient(to_top,rgba(11,11,12,.80)_0%,rgba(11,11,12,0)_58%)] ' +
  'max-[760px]:[background-image:linear-gradient(to_top,rgba(11,11,12,.96)_0%,rgba(11,11,12,.88)_34%,rgba(11,11,12,.38)_62%,rgba(11,11,12,0)_86%)]';

function Band({ division, items, lang, first }) {
  return (
    <section className={`mt-[clamp(44px,7vw,110px)] ${first ? '!mt-[clamp(18px,2.6vw,34px)]' : ''}`} id={`band-${division.id}`}>
      <figure className="relative m-0 flex aspect-[2.2/1] min-h-[clamp(420px,52vh,660px)] w-full max-w-full overflow-hidden bg-ink-2 max-[760px]:aspect-[3/4] max-[760px]:min-h-0">
        {division.image ? (
          <Image
            fill
            priority={first}
            sizes="100vw"
            className="object-cover rtl:scale-x-[-1] max-[760px]:[object-position:76%_50%]"
            src={mp(division.image)}
            alt=""
          />
        ) : (
          <span className={plateCls} aria-hidden="true">
            <span className={grain} />
            <span className={plateRing} />
            <span className={plateNumber}>{division.n}</span>
          </span>
        )}
        <span className={`pointer-events-none absolute inset-0 ${bandScrim}`} aria-hidden="true" />
        <figcaption className="absolute inset-x-0 bottom-0 px-[var(--pad)] pb-[clamp(26px,4vw,56px)] max-[760px]:pb-[clamp(22px,6vw,34px)]">
          <span className="mx-auto block w-[min(100%,var(--max))] px-0">
            <span className="block max-w-[min(100%,60rem)] max-[760px]:max-w-none">
              <span className={`${wlab} mb-[.55em] text-red-tx`}>{division.n}</span>
              <span
                className={`${d2} block max-w-[20ch] text-paper [text-shadow:0_2px_40px_rgba(11,11,12,.8)] [text-wrap:balance] max-[760px]:max-w-[14ch]`}
              >
                {division.title[lang] || division.title.en}
              </span>
              {(division.lead || division.desc) && (
                <span className={`${wlab} mt-[clamp(14px,1.8vw,22px)] text-red-tx`}>
                  {(division.lead && (division.lead[lang] || division.lead.en)) || ''}
                </span>
              )}
              {division.desc && (
                <span className="mt-[.75em] block max-w-[52ch] font-ui text-[clamp(.92rem,1.05vw,1.02rem)] leading-[1.66] text-t-70 [text-shadow:0_1px_26px_rgba(11,11,12,.9)] rtl:font-ar rtl:leading-[1.95]">
                  {division.desc[lang] || division.desc.en}
                </span>
              )}
            </span>
          </span>
        </figcaption>
      </figure>
      <div className={workWrap}>
        <div className="block">
          {items.map((p) => (
            <WorkPanel key={p.id} p={p} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}

const sortBtn =
  'border-0 bg-transparent px-[1.3em] py-[.95em] font-display text-[.7rem] font-semibold uppercase tracking-[.18em] text-t-70 [font-stretch:112%] aria-checked:bg-red aria-checked:text-paper rtl:font-ar rtl:text-[.9rem] rtl:normal-case rtl:tracking-normal';

export default function WorkMain({ lang, sort = 'oldest', onSort }) {
  const order = sort === 'newest' ? 'newest' : 'oldest';
  const list = SPIRIT_WORKS.slice().sort((a, b) => {
    const ay = a.year || 0;
    const by = b.year || 0;
    return order === 'oldest' ? ay - by : by - ay;
  });

  return (
    <main id="main">
      <div id="listView">
        <section id="top" className="relative pt-(--nav) pb-(--sec)">
          <div id="works">
            <div className={`${workWrap} max-[900px]:block`}>
              <div
                className="mb-1.5 mt-[clamp(22px,6vw,32px)] hidden w-max max-w-full border border-[rgba(244,241,234,.18)] max-[900px]:flex"
                role="radiogroup"
              >
                <button type="button" role="radio" aria-checked={order === 'oldest'} data-s="oldest" className={sortBtn} onClick={() => onSort?.('oldest')}>
                  <span data-l="en">Oldest First</span>
                  <span data-l="ar">القديم أولاً</span>
                </button>
                <button type="button" role="radio" aria-checked={order === 'newest'} data-s="newest" className={sortBtn} onClick={() => onSort?.('newest')}>
                  <span data-l="en">Newest First</span>
                  <span data-l="ar">الحديث أولاً</span>
                </button>
              </div>
            </div>
            {SPIRIT_DIVISIONS.map((division, index) => {
              const items = list.filter((p) => p.division === division.id);
              if (!items.length) return null;
              return <Band key={division.id} division={division} items={items} lang={lang} first={index === 0} />;
            })}
          </div>
        </section>
      </div>
    </main>
  );
}

export { WorkPanel };
