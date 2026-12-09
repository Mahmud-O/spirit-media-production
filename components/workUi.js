/* Shared Tailwind recipes for the work list and project detail pages.
   Values mirror app/styles/style.css + bridge.css 1:1. */

export const wrap = 'mx-auto w-[min(100%,1560px)] px-[clamp(20px,5vw,80px)]';

export const d1 =
  'font-display font-extrabold uppercase tracking-[.005em] [font-stretch:118%] text-d1 ' +
  'rtl:font-ar rtl:font-extrabold rtl:normal-case rtl:tracking-normal rtl:[font-stretch:normal]';
export const d2 =
  'font-display font-extrabold uppercase tracking-[.005em] [font-stretch:118%] text-d2 ' +
  'rtl:font-ar rtl:font-extrabold rtl:normal-case rtl:tracking-normal rtl:[font-stretch:normal]';
export const d3 =
  'font-display font-extrabold uppercase tracking-[.005em] [font-stretch:118%] text-d3 ' +
  'rtl:font-ar rtl:font-extrabold rtl:normal-case rtl:tracking-normal rtl:[font-stretch:normal]';
export const d4 =
  'font-display font-bold tracking-[-.014em] [font-stretch:112%] text-d4 ' +
  'rtl:font-ar rtl:font-extrabold rtl:tracking-normal rtl:[font-stretch:normal]';

export const lab =
  'block font-display text-[.69rem] font-semibold uppercase tracking-[.24em] text-t-46 [font-stretch:112%] ' +
  'rtl:font-ar rtl:text-[.78rem] rtl:font-semibold rtl:tracking-normal rtl:[font-stretch:normal] rtl:normal-case';
export const labGold = 'text-red-tx';

export const body =
  'text-[clamp(1rem,1.05vw,1.09rem)] leading-[1.78] text-t-70 max-w-[64ch] ' +
  'rtl:text-[clamp(.98rem,1.05vw,1.08rem)] rtl:leading-[2] rtl:max-w-[56ch]';
export const bodyLg =
  'text-[clamp(1.08rem,1.35vw,1.3rem)] leading-[1.68] text-paper ' +
  'rtl:text-[clamp(1.08rem,1.32vw,1.26rem)] rtl:leading-[1.9]';

/* .cta — the bridge (Oct look) boxed outline button used on work + detail */
export const cta =
  'group relative isolate inline-flex items-center gap-[.85em] overflow-hidden border-[1.5px] border-red ' +
  'px-[1.7em] py-[1em] font-display text-[.76rem] font-semibold uppercase tracking-[.2em] text-paper ' +
  '[font-stretch:112%] transition-colors duration-400 rtl:font-ar rtl:tracking-normal ' +
  "after:absolute after:inset-0 after:-z-10 after:origin-left after:scale-x-0 after:bg-red after:content-[''] " +
  'after:transition-transform after:duration-500 after:ease-e hover:after:scale-x-100 rtl:after:origin-right';

export const ctaSolid =
  cta + ' border-red bg-red text-paper hover:bg-red-deep';

export const ctaGold = 'border-red text-paper';

export const ctaArrow =
  'h-[1.05em] w-[1.05em] fill-none stroke-current stroke-[1.2] transition-transform duration-[.6s] ease-e ' +
  'group-hover:translate-x-[5px] rtl:scale-x-[-1] rtl:group-hover:[transform:scaleX(-1)_translateX(5px)]';

export const ctas = 'flex flex-wrap items-center gap-[clamp(22px,3vw,46px)]';

/* .acts / .act — the line of small labelled links under a work card */
export const acts = 'mt-[clamp(18px,2.4vw,30px)] flex flex-wrap gap-[clamp(12px,1.6vw,26px)]';
export const act =
  'border-b border-[rgba(196,16,29,.62)] pb-[.5em] font-ui text-[.68rem] font-medium uppercase ' +
  'tracking-[.19em] text-t-70 transition-[color,border-color] duration-[350ms] ease-e2 ' +
  'hover:border-gold hover:text-gold focus-visible:border-gold focus-visible:text-gold ' +
  'rtl:font-ar rtl:text-[.86rem] rtl:font-semibold rtl:normal-case rtl:tracking-[.02em]';

/* .reel-frame — poster facade replaced by the player in SiteBehavior */
export const reelFrame =
  'reel-frame group/reel relative isolate w-full aspect-video cursor-pointer overflow-hidden ' +
  '[&>iframe]:absolute [&>iframe]:inset-0 [&>iframe]:h-full [&>iframe]:w-full [&>iframe]:border-0 ' +
  '[background:radial-gradient(60%_90%_at_50%_50%,rgba(227,162,74,.11),transparent_68%),radial-gradient(120%_80%_at_10%_110%,rgba(155,10,17,.13),transparent_60%),var(--color-ink-2)] ' +
  "before:absolute before:inset-[clamp(12px,1.6vw,26px)] before:z-[1] before:pointer-events-none before:border before:border-[rgba(244,241,234,.08)] before:content-[''] " +
  "after:pointer-events-none after:absolute after:inset-0 after:z-[1] after:bg-[linear-gradient(180deg,rgba(11,11,12,.55),rgba(11,11,12,.16)_42%,rgba(11,11,12,.72))] after:content-[''] after:transition-[background,opacity] after:duration-[.8s] after:ease-e2 [.playing&]:after:opacity-0";

export const reelImg =
  'h-full w-full object-cover transition-[transform,filter] duration-[1.6s,1s] motion-safe:group-hover/reel:scale-[1.035]';

export const play =
  'absolute start-1/2 top-1/2 z-[3] grid aspect-square w-[clamp(72px,8.5vw,116px)] -translate-x-1/2 -translate-y-1/2 ' +
  'place-items-center rounded-full border border-[rgba(244,241,234,.42)] text-paper ' +
  'after:absolute after:-inset-px after:rounded-full after:border after:border-[rgba(244,241,234,.28)] after:content-[""] after:animate-ring ' +
  'transition-[border-color,background] duration-[.6s] ease-e2 rtl:translate-x-1/2 ' +
  'group-hover/reel:border-paper group-hover/reel:bg-[rgba(244,241,234,.08)]';

export const playIcon = 'w-[22%] h-[22%] fill-current ms-[14%] rtl:scale-x-[-1] rtl:ms-0 rtl:me-[14%]';

export const reelNote =
  'mt-[1.4em] text-[.8rem] text-t-46 [&_a]:border-b [&_a]:border-[rgba(227,162,74,.42)] [&_a]:text-gold';

export const crumb =
  'flex gap-[.7em] text-[.72rem] uppercase tracking-[.14em] text-t-28 mb-[clamp(22px,3vw,36px)] ' +
  'rtl:text-[.86rem] rtl:tracking-normal rtl:normal-case [&_a:hover]:text-red-tx';

/* .values credit list */
export const values = 'grid';
export const value =
  'grid grid-cols-[auto_minmax(0,.3fr)_minmax(0,1fr)] items-baseline gap-[clamp(18px,3vw,48px)] ' +
  'border-t border-hair-soft py-[clamp(22px,3vw,34px)] last:border-b';
export const valueN = 'font-ui text-[.7rem] tracking-[.18em] text-red-tx';

/* film-grain overlay used by poster plates */
export const grain =
  'pointer-events-none absolute inset-[-50%] z-0 animate-grain opacity-[.045] [background-image:var(--grain)]';

/* .plate — the fallback poster plate */
export const plate = 'absolute inset-0 grid place-content-center justify-items-center gap-[1.4em] overflow-hidden bg-ink-2';
export const plateN =
  'relative font-display text-[clamp(3.2rem,8vw,7rem)] font-semibold leading-none tracking-[-.03em] text-[rgba(244,241,234,.20)]';
export const plateRing =
  'absolute start-1/2 top-1/2 aspect-square w-[clamp(120px,15vw,210px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(244,241,234,.07)] pointer-events-none rtl:translate-x-1/2';
