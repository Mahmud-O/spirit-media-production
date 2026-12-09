import Image from 'next/image';
import {
  wrap,
  sec,
  lab,
  disp,
  h1,
  h2,
  h2bts,
  thin,
  red,
  lead,
  body,
  rv,
  d,
  tag,
  hblock,
  btn,
  btnIcon,
} from '@/components/ui';

/* SVG + decorative recipes lifted from app/styles/home.css */
const ico =
  'shrink-0 fill-none stroke-paper stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round] [transition:transform_.5s_var(--ease-home),filter_.5s]';

const rule =
  'my-4 mb-3.5 h-0.5 w-7 bg-red [transition:width_.5s_var(--ease-home)]';

const cornerImg =
  'absolute end-0 top-0 z-0 m-0 aspect-[21/9] w-[min(54%,820px)] ' +
  '[clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)] [mask-image:linear-gradient(to_left,#000_55%,transparent)] [-webkit-mask-image:linear-gradient(to_left,#000_55%,transparent)] ' +
  'rtl:[clip-path:polygon(0_0,82%_0,100%_100%,0_100%)] rtl:[mask-image:linear-gradient(to_right,#000_55%,transparent)] rtl:[-webkit-mask-image:linear-gradient(to_right,#000_55%,transparent)] ' +
  'max-[900px]:relative max-[900px]:mt-[calc(-1*var(--sec))] max-[900px]:-mb-[10%] max-[900px]:w-full max-[900px]:[clip-path:none] max-[900px]:[mask-image:linear-gradient(to_bottom,#000_60%,transparent)] max-[900px]:[-webkit-mask-image:linear-gradient(to_bottom,#000_60%,transparent)] ' +
  "after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(0deg,var(--color-ink)_0%,transparent_45%)] [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>img]:opacity-90";

const slashBase =
  'pointer-events-none absolute aspect-square w-[clamp(120px,16vw,240px)] max-[900px]:w-[clamp(64px,18vw,84px)] ' +
  "before:absolute before:inset-0 before:bg-[linear-gradient(135deg,var(--color-red)_0%,var(--color-red-deep)_60%,transparent_61%)] before:[clip-path:polygon(100%_0,100%_34%,30%_100%,0_100%)] before:content-[''] " +
  "after:absolute after:inset-0 after:bg-[linear-gradient(135deg,rgba(227,162,74,0),rgba(227,162,74,.55))] after:[clip-path:polygon(100%_38%,100%_41%,36%_100%,33%_100%)] after:content-['']";

const valBase =
  'group relative px-[clamp(14px,1.6vw,26px)] py-2 text-center ' +
  "[&+&]:before:absolute [&+&]:before:start-0 [&+&]:before:top-[10%] [&+&]:before:bottom-[10%] [&+&]:before:w-px [&+&]:before:bg-[linear-gradient(transparent,var(--color-red),transparent)] [&+&]:before:content-[''] " +
  'max-[1100px]:[&:nth-child(4)]:before:hidden ' +
  'max-[620px]:[&:nth-child(odd)]:before:hidden max-[620px]:[&:nth-child(4)]:before:block max-[620px]:last:col-span-full max-[620px]:last:before:hidden ' +
  'max-[700px]:px-[10px]';

const whyBase =
  'group relative px-[clamp(16px,2vw,32px)] text-center ' +
  "[&:not(:nth-child(4n+1))]:before:absolute [&:not(:nth-child(4n+1))]:before:start-0 [&:not(:nth-child(4n+1))]:before:inset-y-0 [&:not(:nth-child(4n+1))]:before:w-px [&:not(:nth-child(4n+1))]:before:bg-[linear-gradient(transparent,rgba(196,16,29,.7),transparent)] [&:not(:nth-child(4n+1))]:before:content-[''] " +
  'max-[1100px]:[&:not(:nth-child(4n+1))]:before:hidden max-[1100px]:[&:nth-child(2n)]:before:block ' +
  'max-[620px]:[&:nth-child(n)]:before:hidden max-[620px]:border-b max-[620px]:border-line max-[620px]:pb-8';

const indBase =
  'group relative border-b border-line px-4 py-[clamp(28px,3vw,44px)] text-center transition-[background] duration-500 ' +
  'hover:[background:linear-gradient(180deg,transparent,rgba(196,16,29,.08))] ' +
  "before:absolute before:inset-x-[30%] before:-bottom-px before:h-0.5 before:bg-red before:[transform:scaleX(0)] before:[transition:transform_.5s_var(--ease-home)] before:content-[''] hover:before:[transform:scaleX(1)] " +
  "[&:not(:nth-child(5n))]:after:absolute [&:not(:nth-child(5n))]:after:end-0 [&:not(:nth-child(5n))]:after:top-[22%] [&:not(:nth-child(5n))]:after:bottom-[22%] [&:not(:nth-child(5n))]:after:w-px [&:not(:nth-child(5n))]:after:bg-line [&:not(:nth-child(5n))]:after:content-[''] " +
  'max-[1100px]:[&:not(:nth-child(5n))]:after:hidden';


const dnaHead =
  'grid grid-cols-[minmax(0,1fr)_auto] items-end gap-10 max-[900px]:grid-cols-1';

const emblem =
  'relative z-[1] aspect-square w-[clamp(130px,16vw,210px)] rounded-full ' +
  '[background:radial-gradient(circle,rgba(11,11,12,.85)_55%,transparent_72%)] ' +
  '[&_svg]:h-full [&_svg]:w-full [&_svg]:overflow-visible max-[900px]:order-[-1] max-[900px]:w-[120px]';

const vmGrid =
  'mt-[clamp(56px,7vw,96px)] grid grid-cols-2 border-y border-line max-[900px]:grid-cols-1';

const vmItem =
  'grid grid-cols-[auto_1fr] gap-[clamp(20px,2.4vw,36px)] px-[clamp(0px,2vw,40px)] py-[clamp(32px,4vw,56px)] ' +
  'first:ps-0 first:border-e first:border-line last:pe-0 ' +
  'max-[900px]:px-0 max-[900px]:first:border-e-0 max-[900px]:first:border-b';

const vmIco =
  ico + ' aspect-square h-auto w-[clamp(72px,7vw,96px)] group-hover:translate-y-[-4px] group-hover:[filter:drop-shadow(0_6px_20px_rgba(196,16,29,.45))]';

const vmH3 =
  disp + ' mb-[14px] text-[clamp(1.3rem,2vw,1.8rem)] [&_b]:font-extrabold [&_b]:text-red';

const subH =
  'my-[clamp(56px,7vw,88px)_clamp(28px,3vw,40px)] flex items-center gap-5 ' +
  "after:h-px after:flex-1 after:bg-[linear-gradient(90deg,var(--color-red),transparent)] after:content-[''] " +
  'rtl:after:bg-[linear-gradient(-90deg,var(--color-red),transparent)]';

const subHH3 = disp + ' whitespace-nowrap text-[clamp(1.4rem,2.4vw,2.2rem)]';

const valuesGrid =
  'grid grid-cols-5 max-[1100px]:grid-cols-3 max-[1100px]:gap-y-12 max-[700px]:grid-cols-2';

const valIco =
  ico + ' mx-auto h-16 w-16 group-hover:translate-y-[-5px] group-hover:[filter:drop-shadow(0_6px_18px_rgba(196,16,29,.5))]';

const valH4 =
  'mt-[18px] font-display text-[.92rem] font-bold uppercase tracking-[.14em] [font-stretch:120%] ' +
  'rtl:font-ar rtl:text-[1.15rem] rtl:tracking-normal ' +
  'max-[700px]:text-[clamp(.66rem,3.3vw,.86rem)] max-[700px]:tracking-[.07em] max-[700px]:[font-stretch:108%] max-[700px]:[overflow-wrap:anywhere]';

const valP = 'text-[.92rem] leading-[1.6] text-mute max-[700px]:text-[clamp(.82rem,3.6vw,.92rem)]';

const valRule = rule + ' mx-auto group-hover:w-14';

const commitBox =
  'relative mt-[clamp(64px,8vw,104px)] grid grid-cols-[auto_1fr] items-start gap-[clamp(24px,4vw,56px)] overflow-hidden ' +
  'bg-[linear-gradient(100deg,var(--color-ink-3),var(--color-ink-2))] px-[clamp(24px,5vw,80px)] py-[clamp(40px,5vw,72px)] ' +
  'max-[900px]:grid-cols-1 max-[900px]:pt-[clamp(56px,14vw,72px)] max-[900px]:pb-[clamp(84px,22vw,104px)]';

const commitIco =
  ico + ' aspect-square h-auto w-[clamp(76px,8vw,110px)] max-[900px]:relative max-[900px]:z-[1]';

const commitH3 = disp + ' mb-[18px] text-[clamp(1.4rem,2.4vw,2.2rem)]';

const commitP = 'max-w-[72ch] text-mute';
const commitP2 = commitP + ' mt-[10px]';

const signP =
  'mt-[22px] font-display text-[.95rem] font-semibold uppercase tracking-[.08em] text-paper [font-stretch:115%] ' +
  '[&>span]:text-gold rtl:font-ar rtl:text-[1.15rem] rtl:normal-case rtl:tracking-normal rtl:[font-stretch:normal]';

const slashTr = 'end-0 top-0 [transform:scaleY(-1)] rtl:[transform:scale(-1,-1)]';
const slashBl = 'bottom-0 start-0 [transform:scaleX(-1)] rtl:[transform:none]';

const cornerCut =
  'absolute bottom-0 end-0 z-[1] h-[46%] w-[34%] rtl:[transform:scaleX(-1)] ' +
  '[background:linear-gradient(135deg,transparent_49.4%,var(--color-red)_49.5%,var(--color-red-deep)_63%,transparent_63.1%)]';

const indGrid =
  'mt-[clamp(48px,6vw,80px)] grid grid-cols-5 border-t border-line max-[1100px]:grid-cols-3 max-[700px]:grid-cols-2';

const indIco =
  ico + ' mx-auto h-[68px] w-[68px] group-hover:translate-y-[-5px] group-hover:[filter:drop-shadow(0_6px_18px_rgba(196,16,29,.5))]';

const indP =
  'mt-[18px] font-display text-[.78rem] font-semibold uppercase leading-[1.5] tracking-[.14em] [font-stretch:112%] ' +
  'rtl:font-ar rtl:text-[1.02rem] rtl:normal-case rtl:tracking-normal ' +
  'max-[620px]:text-[.7rem] max-[620px]:tracking-[.1em]';

const bandBox =
  'relative m-0 mt-[clamp(48px,6vw,80px)] aspect-[32/9] overflow-hidden ' +
  "[clip-path:polygon(4%_0,100%_0,96%_100%,0_100%)] after:absolute after:inset-0 after:content-[''] " +
  'after:[background:linear-gradient(90deg,rgba(11,11,12,.55),transparent_30%,transparent_70%,rgba(11,11,12,.55))] ' +
  'max-[900px]:aspect-[21/9] [&>img]:h-full [&>img]:w-full [&>img]:object-cover';

const bandCutL =
  'absolute start-0 top-0 z-[1] h-full w-[18%] [background:linear-gradient(115deg,var(--color-red)_0_22%,transparent_22.4%)]';
const bandCutR =
  'absolute end-0 top-0 z-[1] h-full w-[18%] [background:linear-gradient(115deg,transparent_77.6%,var(--color-red)_78%)]';

const whyGrid =
  'mt-[clamp(48px,6vw,80px)] grid grid-cols-4 gap-y-[clamp(40px,5vw,64px)] max-[1100px]:grid-cols-2 max-[620px]:grid-cols-1';

const whyN = 'mb-4 block font-display text-[.7rem] tracking-[.2em] text-dim [font-stretch:125%]';

const whyIco =
  ico + ' mx-auto h-[62px] w-[62px] group-hover:translate-y-[-5px] group-hover:[filter:drop-shadow(0_6px_18px_rgba(196,16,29,.5))]';

const whyRule = rule + ' mx-auto group-hover:w-14';

const whyP =
  'mx-auto max-w-[26ch] text-[.98rem] leading-[1.55] text-paper rtl:text-[1.04rem] rtl:leading-[1.85]';

const expTrackHome =
  'relative mt-[clamp(56px,7vw,96px)] grid grid-cols-6 gap-[clamp(12px,1.6vw,24px)] ' +
  'before:absolute before:inset-x-[calc(100%/12)] before:top-[27px] before:h-0.5 before:origin-left before:scale-x-0 data-[in]:before:scale-x-100 ' +
  'before:bg-[repeating-linear-gradient(90deg,#C4101D_0_10px,transparent_10px_18px)] before:opacity-75 ' +
  'before:transition-transform before:duration-[1800ms] before:ease-home before:content-[""] rtl:before:origin-right ' +
  'max-[1100px]:grid-cols-3 max-[1100px]:gap-y-14 max-[1100px]:before:hidden ' +
  'max-[620px]:grid-cols-1 max-[620px]:gap-y-10';

const stageHome =
  'group relative text-center ' +
  'max-[620px]:grid max-[620px]:grid-cols-[56px_1fr] max-[620px]:gap-x-5 max-[620px]:text-start';

const numHome =
  'relative z-[1] mx-auto grid h-14 w-14 place-items-center bg-ink font-display text-[.95rem] font-bold text-paper [font-stretch:125%] ' +
  'before:absolute before:inset-0 before:-z-[1] before:rotate-45 before:border-2 before:border-red before:bg-ink ' +
  'before:transition-colors before:duration-[.4s] before:content-[""] group-hover:before:bg-red ' +
  'max-[620px]:m-0 max-[620px]:[grid-row:1/5]';

const stageIcoHome =
  'mx-auto mt-7 h-[58px] w-[58px] shrink-0 fill-none stroke-paper stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round] ' +
  '[transition:transform_.5s_var(--ease-home),filter_.5s] ' +
  'group-hover:translate-y-[-5px] group-hover:[filter:drop-shadow(0_6px_18px_rgba(196,16,29,.5))] max-[620px]:hidden';

const stageH4Home =
  'mt-4 flex min-h-[2.6em] items-center justify-center font-display text-[.98rem] font-bold leading-[1.3] [font-stretch:112%] ' +
  'rtl:font-ar rtl:text-[1.12rem] rtl:leading-[1.5] ' +
  'max-[620px]:mt-[10px] max-[620px]:min-h-0 max-[620px]:justify-start';

const stageRuleHome =
  'mx-auto mb-[14px] mt-4 h-0.5 w-7 bg-red transition-[width] duration-500 ease-home max-[620px]:mx-0';

const stageListHome = 'grid gap-2 px-1 text-start';

const stageLiHome =
  'relative ps-4 text-[.84rem] leading-[1.45] text-mute ' +
  'before:absolute before:start-0 before:top-[.55em] before:h-1.5 before:w-1.5 before:rotate-45 before:bg-red before:content-[""] ' +
  'rtl:text-[.95rem] rtl:leading-[1.7]';

const ctaSection =
  'relative isolate flex min-h-[min(92vh,860px)] items-center overflow-hidden border-t border-line bg-[#0a0204]';

const ctaPhoto =
  'absolute inset-0 -z-[3] h-full w-full object-cover object-[right_center] rtl:scale-x-[-1]';

const ctaShade =
  'absolute inset-0 -z-[2] [background:linear-gradient(90deg,rgba(8,1,3,.95)_0%,rgba(8,1,3,.82)_38%,rgba(8,1,3,.25)_70%,rgba(8,1,3,.15))] ' +
  'rtl:scale-x-[-1] max-[900px]:scale-x-100! max-[900px]:[background:linear-gradient(180deg,rgba(8,1,3,.55),rgba(8,1,3,.9)_60%)]';

const smokePhoto =
  'absolute inset-0 -z-[2] animate-haze-slow rtl:scale-x-[-1] ' +
  '[background:radial-gradient(45%_55%_at_80%_35%,rgba(196,16,29,.35),transparent_70%),radial-gradient(60%_50%_at_70%_100%,rgba(155,10,17,.35),transparent_70%)]';

const lensBox =
  'absolute start-0 top-1/2 -z-[1] aspect-square w-[min(78vh,720px)] animate-focus ' +
  '[transform:translate(-58%,-50%)] rtl:animate-focus-r rtl:[transform:translate(58%,-50%)] max-[900px]:opacity-[.45]';

const lensRingHome = 'absolute rounded-full';
const lensShadowHome =
  '[box-shadow:0_0_30px_rgba(196,16,29,.35),inset_0_0_30px_rgba(196,16,29,.25)]';

const grainHome =
  'pointer-events-none absolute inset-[-50%] z-[1] animate-grain opacity-[.06] [background-image:var(--grain)]';

const ctaIn = 'relative py-[var(--sec)] ps-[clamp(0px,14vw,240px)] max-[900px]:ps-0';

const ctaH2Home =
  'max-w-[16ch] font-display text-[clamp(2.4rem,6.2vw,5.6rem)] font-bold uppercase leading-[1.02] [font-stretch:85%] ' +
  '[&_em]:not-italic [&_em]:text-red ' +
  'rtl:font-ar rtl:text-[clamp(2.2rem,5vw,4.4rem)] rtl:leading-[1.35] rtl:normal-case rtl:[font-stretch:normal]';

const ctaRuleHome = 'mb-6 mt-[30px] h-0.5 w-16 bg-red';

export default function HomeMain({ lang }) {
  return (
    <>
      <main id="top">
<section className="relative isolate grid min-h-svh place-items-center overflow-hidden bg-[#070708]">
  <div className="absolute inset-0 -z-[2]" aria-hidden="true">
    {/* The looping hero film was never delivered; until it is, the approved
        poster stands in as the still (no 404s for missing video files). */}
    <Image fill priority sizes="100vw" className="bg-[#070708] object-cover" src="/assets/img/home/hero-poster.webp" alt="" />
  </div>
  <div className="pointer-events-none absolute inset-0 -z-[1] [background:linear-gradient(90deg,rgba(7,7,8,.55),rgba(7,7,8,.25)_55%,rgba(7,7,8,.35)),linear-gradient(180deg,rgba(7,7,8,.45),transparent_30%,transparent_70%,rgba(7,7,8,.85))]" aria-hidden="true">
  </div>
  <svg className="pointer-events-none absolute inset-0 z-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="gR2" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#C4101D" />
        <stop offset=".6" stopColor="#7a0a12" />
        <stop offset="1" stopColor="#7a0a12" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="gG" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#E3A24A" stopOpacity="0" />
        <stop offset=".5" stopColor="#F2C27A" />
        <stop offset="1" stopColor="#E3A24A" stopOpacity="0" />
      </linearGradient>
    </defs>
    <polygon className="[transform-box:fill-box] origin-center animate-drift3" points="-60,-40 360,-40 -60,250" fill="url(#gR2)" opacity=".55" />
    <polygon className="[transform-box:fill-box] origin-center animate-drift2" points="1660,690 1660,940 1300,940" fill="url(#gR2)" opacity=".6" />
    <polyline className="[stroke-dasharray:1400] [stroke-dashoffset:1400] [animation:draw_3.2s_.3s_var(--ease-home)_forwards,shimmer_6s_3.5s_ease-in-out_infinite]" points="-60,258 368,-40" fill="none" stroke="url(#gG)" strokeWidth="1.4" />
    <polyline className="[stroke-dasharray:1400] [stroke-dashoffset:1400] [animation:draw_3.2s_.3s_var(--ease-home)_forwards,shimmer_6s_3.5s_ease-in-out_infinite]" points="1660,682 1292,940" fill="none" stroke="url(#gG)" strokeWidth="1.4" />
  </svg>
  <div className="pointer-events-none absolute inset-0 z-0 [background:radial-gradient(120%_90%_at_50%_45%,transparent_45%,rgba(0,0,0,.75))]" aria-hidden="true">
  </div>
  <div className="pointer-events-none absolute inset-[-50%] z-[1] opacity-[.06] [background-image:var(--grain)] animate-grain" aria-hidden="true">
  </div>
  <div className="relative z-[2] w-[min(980px,calc(100%-32px))] border border-[rgba(244,241,234,.22)] px-[clamp(22px,5vw,72px)] py-[clamp(36px,6vw,76px)] text-center backdrop-blur-[2px] [background:linear-gradient(180deg,rgba(11,11,12,.22),rgba(11,11,12,.38))] before:absolute before:-start-0.5 before:-top-0.5 before:h-11 before:w-11 before:border-s-2 before:border-t-2 before:border-red before:content-[''] after:absolute after:-bottom-0.5 after:-end-0.5 after:h-11 after:w-11 after:border-b-2 after:border-e-2 after:border-red after:content-[''] max-[620px]:before:h-7 max-[620px]:before:w-7 max-[620px]:after:h-7 max-[620px]:after:w-7">
    <span className="absolute -end-px -top-px h-3 w-3 bg-red [clip-path:polygon(0_0,100%_0,0_100%)] [transform:scaleX(-1)] rtl:[transform:none]">
    </span>
    <span className="absolute -bottom-px -start-px h-3 w-3 bg-red [clip-path:polygon(0_0,100%_0,0_100%)] [transform:scaleY(-1)] rtl:[transform:scale(-1,-1)]">
    </span>
    <div className={`${lab} mb-[clamp(20px,3vw,32px)] flex items-center justify-center gap-[14px] text-mute opacity-0 [transform:translateY(18px)] animate-up delay-[.5s]`}>
      <span data-l="en">
        Est. 2014
      </span>
      <span data-l="ar">
        تأسست 2014
      </span>
      <i className="h-1.5 w-1.5 rotate-45 bg-red">
      </i>
      <span data-l="en">
        Cairo, Egypt
      </span>
      <span data-l="ar">
        القاهرة، مصر
      </span>
    </div>
    <h1 className={`${h1} [&_span]:block opacity-0 [transform:translateY(18px)] animate-up delay-[.7s]`}>
      <span data-l="en">
        <span>
          Spirit Media
        </span>
        <span className={thin}>
          Production
        </span>
      </span>
      <span data-l="ar">
        <span>
          سبريت
        </span>
        <span className={thin}>
          للإنتاج الفني
        </span>
      </span>
    </h1>
    <div className="mx-auto my-[clamp(22px,3vw,32px)] h-0.5 w-[72px] bg-[linear-gradient(90deg,transparent,var(--color-red),transparent)] opacity-0 [transform:translateY(18px)] animate-up delay-[1s]">
    </div>
    <p className="font-display font-light uppercase tracking-[.18em] text-gold [font-stretch:100%] text-tagline opacity-0 [transform:translateY(18px)] animate-up delay-[1.15s] rtl:font-normal rtl:tracking-normal">
      <span data-l="en">
        Where Stories Become Legacy
      </span>
      <span data-l="ar">
        حين تتحول القصص إلى إرث
      </span>
    </p>
  </div>
  <button className="absolute bottom-[clamp(20px,4vh,40px)] left-1/2 z-[3] flex -translate-x-1/2 flex-col items-center gap-3 text-mute" type="button" data-scroll="#about" aria-label="Scroll down">
    <span className={`${lab} animate-cue`}>
      <span data-l="en">
        Scroll
      </span>
      <span data-l="ar">
        انزل
      </span>
    </span>
    <span className="relative h-14 w-px overflow-hidden bg-[rgba(244,241,234,.18)] after:absolute after:inset-x-0 after:top-[-40%] after:h-[40%] after:animate-fall after:bg-red after:content-['']" aria-hidden="true">
    </span>
  </button>
</section>
<section className={sec} id="about">
  <div className={wrap}>
    <div className={`${tag} ${lab} ${rv} mb-7`} data-rv>
      <span data-l="en">
        01 — About
      </span>
      <span data-l="ar">
        ٠١ — من نحن
      </span>
    </div>
    <div className={`${hblock} ${rv} ${d[1]}`} data-rv>
      <h2 className={`${h2bts} [&_[data-l]>span]:block`}>
        <span data-l="en">
          <span>
            Beyond
          </span>
          <span className={thin}>
            the Story
          </span>
        </span>
        <span data-l="ar">
          <span>
            ما وراء
          </span>
          <span className={thin}>
            القصة
          </span>
        </span>
      </h2>
      <p className="mt-[18px] font-display font-medium uppercase tracking-[.14em] text-red-tx [font-stretch:118%] text-[clamp(1rem,1.7vw,1.4rem)] rtl:tracking-normal rtl:text-[clamp(1.15rem,2vw,1.6rem)]">
        <span data-l="en">
          Crafting Stories. Preserving Legacy.
        </span>
        <span data-l="ar">
          نصوغ القصص. ونحفظ الإرث.
        </span>
      </p>
    </div>
    <div className="mt-[clamp(48px,6vw,80px)] grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start gap-[clamp(32px,5vw,80px)] max-[900px]:grid-cols-1">
      <div>
        <div data-l="en">
          <p className={`${rv} max-w-[60ch] text-paper text-[clamp(1.22rem,1.75vw,1.52rem)] leading-[1.65] rtl:text-[clamp(1.28rem,1.85vw,1.6rem)] rtl:leading-[1.95]`} data-rv>
            Founded in 2014 by producer and director 
            <a className="border-b border-current text-red-tx" href={`/${lang}/about-ceo`}>
              Omar Ahmed Khodier
            </a>
            , Spirit Media Production is an independent premium media production company dedicated to developing and producing world-class visual content that resonates across cultures and generations.
          </p>
          <p className={`${rv} ${d[1]} mt-[18px] max-w-[64ch] text-mute text-[clamp(1.08rem,1.3vw,1.22rem)] leading-[1.8] rtl:text-[clamp(1.14rem,1.4vw,1.3rem)] rtl:leading-[2]`} data-rv>
            Driven by a passion for authentic storytelling and cinematic excellence, the company has established itself as a trusted creative partner for broadcasters, cultural institutions, government entities, and international organizations seeking compelling, high-impact productions.
          </p>
          <p className={`${rv} ${d[2]} mt-[18px] max-w-[64ch] text-mute text-[clamp(1.08rem,1.3vw,1.22rem)] leading-[1.8] rtl:text-[clamp(1.14rem,1.4vw,1.3rem)] rtl:leading-[2]`} data-rv>
            For more than a decade, Spirit Media Production has transformed complex ideas, historical narratives, and human experiences into visually captivating productions that combine artistic vision with the highest international production standards. Every project is approached with meticulous research, cinematic craftsmanship, and an unwavering commitment to authenticity.
          </p>
          <p className={`${rv} ${d[3]} mt-[18px] max-w-[64ch] text-mute text-[clamp(1.08rem,1.3vw,1.22rem)] leading-[1.8] rtl:text-[clamp(1.14rem,1.4vw,1.3rem)] rtl:leading-[2]`} data-rv>
            From award-caliber documentaries and television productions to commercial campaigns, live events, branded content, and digital media, our work is distinguished by exceptional storytelling, technical precision, and powerful visual identity.
          </p>
        </div>
        <div data-l="ar">
          <p className={`${rv} max-w-[60ch] text-paper text-[clamp(1.22rem,1.75vw,1.52rem)] leading-[1.65] rtl:text-[clamp(1.28rem,1.85vw,1.6rem)] rtl:leading-[1.95]`} data-rv>
            تأسست Spirit Media Production عام 2014 على يد المنتج والمخرج 
            <a className="border-b border-current text-red-tx" href={`/${lang}/about-ceo`}>
              عمر أحمد خضير
            </a>
            ، وهي شركة مستقلة متخصصة في الإنتاج الإعلامي الراقي، تُعنى بتطوير وإنتاج محتوى بصري بمستوى عالمي، يتجاوز الحدود الثقافية والجغرافية، ويترك أثرًا لدى مختلف الثقافات والأجيال.
          </p>
          <p className={`${rv} ${d[1]} mt-[18px] max-w-[64ch] text-mute text-[clamp(1.08rem,1.3vw,1.22rem)] leading-[1.8] rtl:text-[clamp(1.14rem,1.4vw,1.3rem)] rtl:leading-[2]`} data-rv>
            وانطلاقًا من شغفها بسرد القصص الأصيلة والتميز السينمائي، رسخت الشركة مكانتها كشريك إبداعي موثوق به لشبكات البث، والمؤسسات الثقافية، والجهات الحكومية، والمنظمات الدولية، التي تبحث عن إنتاجات مؤثرة، آسرة، وذات قيمة استثنائية.
          </p>
          <p className={`${rv} ${d[2]} mt-[18px] max-w-[64ch] text-mute text-[clamp(1.08rem,1.3vw,1.22rem)] leading-[1.8] rtl:text-[clamp(1.14rem,1.4vw,1.3rem)] rtl:leading-[2]`} data-rv>
            وعلى مدار أكثر من عقد، نجحت Spirit Media Production في تحويل الأفكار المعقدة، والسرديات التاريخية، والتجارب الإنسانية إلى أعمال بصرية آسرة، تجمع بين الرؤية الفنية وأعلى معايير الإنتاج العالمية. ونتعامل مع كل مشروع من خلال بحث دقيق، وحرفية سينمائية رفيعة، والتزام راسخ بالأصالة والمصداقية.
          </p>
          <p className={`${rv} ${d[3]} mt-[18px] max-w-[64ch] text-mute text-[clamp(1.08rem,1.3vw,1.22rem)] leading-[1.8] rtl:text-[clamp(1.14rem,1.4vw,1.3rem)] rtl:leading-[2]`} data-rv>
            ومن الأفلام الوثائقية والإنتاجات التلفزيونية ذات المستوى الرفيع، إلى الحملات الإعلانية، والفعاليات الحية، والمحتوى المخصص للعلامات التجارية، والإعلام الرقمي؛ تتميز أعمالنا بسرد استثنائي للقصص، ودقة تقنية عالية، وهوية بصرية قوية ومؤثرة.
          </p>
        </div>
      </div>
      <div className={`${rv} ${d[2]} sticky top-[110px] max-[900px]:relative max-[900px]:top-0 max-[900px]:order-[-1]`} data-rv>
        <div className="reel-frame group relative aspect-video cursor-pointer overflow-hidden bg-black max-[900px]:aspect-[5/4]" role="button" tabIndex="0" aria-label="Play the showreel" data-embed="https://drive.google.com/file/d/1DTrPXx-_U_aVDeWHiOchvrIFyH_ulm0p/preview">
          <Image fill sizes="(max-width: 900px) 100vw, 45vw" className="object-cover [transition:transform_1.4s_var(--ease-home)] group-hover:[transform:scale(1.035)]" src="/assets/img/home/reel-collage.webp" alt="" />
          <span className="absolute start-0 top-0 z-[2] h-1 w-16 bg-red">
          </span>
          <span className="absolute start-0 top-0 z-[2] h-16 w-1 bg-red">
          </span>
          <span className="absolute inset-0 z-[2] m-auto grid aspect-square w-[clamp(72px,9vw,108px)] place-items-center [.playing_&]:hidden" aria-hidden="true">
            <span className="absolute inset-0 border-[1.5px] border-[rgba(244,241,234,.85)] [transform:rotate(45deg)] [transition:transform_.6s_var(--ease-home),border-color_.4s] before:absolute before:-inset-[14px] before:animate-halo before:border before:border-[rgba(196,16,29,.6)] before:content-[''] group-hover:border-red group-hover:[transform:rotate(225deg)]">
            </span>
            <svg className="w-[26%] fill-paper ms-[6%] rtl:ms-0 rtl:me-[6%] rtl:[transform:scaleX(-1)]" viewBox="0 0 24 24">
              <path d="M7 4v16l13-8z" />
            </svg>
          </span>
          <span className={`${lab} absolute bottom-4 start-5 z-[2] text-paper [.playing_&]:hidden`}>
            <span data-l="en">
              Showreel
            </span>
            <span data-l="ar">
              الشوريل
            </span>
          </span>
        </div>
        <div className="mt-4 flex items-center justify-between gap-4 text-mute">
          <span className={`${lab} text-paper`}>
            <span data-l="en">
              Spirit Media Production — Showreel
            </span>
            <span data-l="ar">
              سبريت للإنتاج الفني — الشوريل
            </span>
          </span>
          <a className={`${lab} text-mute transition-colors duration-300 hover:text-red-tx`} href="https://drive.google.com/file/d/1DTrPXx-_U_aVDeWHiOchvrIFyH_ulm0p/view?usp=sharing" target="_blank" rel="noopener">
            <span data-l="en">
              Open in new tab ↗
            </span>
            <span data-l="ar">
              افتح في تبويب جديد ↗
            </span>
          </a>
        </div>
      </div>
    </div>
  </div>
</section>
<section className={`${sec} relative overflow-hidden border-t border-line`} id="dna">
  <figure className={cornerImg} aria-hidden="true">
    <Image fill sizes="(max-width: 900px) 100vw, 54vw" src="/assets/img/home/dna.webp" alt="" />
    <span className={cornerCut}>
    </span>
  </figure>
  <div className={`${wrap} relative z-[1]`}>
    <div className={`${tag} ${lab} ${rv} mb-7`} data-rv>
      <span data-l="en">
        02 — Our Creative DNA
      </span>
      <span data-l="ar">
        ٠٢ — جوهرنا الإبداعي
      </span>
    </div>
    <div className={dnaHead}>
      <div className={`${hblock} ${rv} ${d[1]}`} data-rv>
        <h2 className={`${h2} [&_[data-l]>span]:block`}>
          <span data-l="en">
            <span className={thin}>
              Our Creative
            </span>
            <span className={red}>
              DNA
            </span>
          </span>
          <span data-l="ar">
            <span className={thin}>
              جوهرنا
            </span>
            <span className={red}>
              الإبداعي
            </span>
          </span>
        </h2>
        <p className={`${lead} mt-[22px]`} data-l="en">
          We believe every story has value worth telling — which is why we turn ideas into visual work that touches emotions, preserves history, and inspires the future.
        </p>
        <p className={`${lead} mt-[22px]`} data-l="ar">
          نؤمن بأن لكل قصة قيمة تستحق أن تُروى، ولهذا نحوّل الأفكار إلى أعمال بصرية تلامس المشاعر، وتحفظ التاريخ، وتُلهم المستقبل.
        </p>
      </div>
      <div className={`${emblem} ${rv} ${d[2]}`} data-rv aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <g fill="none" stroke="#F4F1EA" strokeWidth="1.2" opacity=".9">
            <circle cx="100" cy="100" r="92" strokeDasharray="2 6" />
            <circle cx="100" cy="100" r="74" />
          </g>
          <path d="M100 8v20M100 172v20M8 100h20M172 100h20" stroke="#C4101D" strokeWidth="2" />
          <path d="M34 100c18-28 42-40 66-40s48 12 66 40c-18 28-42 40-66 40s-48-12-66-40Z" fill="none" stroke="#F4F1EA" strokeWidth="1.8" />
          <circle cx="100" cy="100" r="25" fill="#C4101D" />
          <circle cx="100" cy="100" r="11" fill="#0B0B0C" />
          <circle cx="93" cy="93" r="4" fill="#F4F1EA" />
        </svg>
      </div>
    </div>
    <div className={vmGrid}>
      <div className={`${vmItem} ${rv}`} data-rv>
        <svg className={vmIco}>
          <use href="#i-eye" />
        </svg>
        <div>
          <h3 className={vmH3}>
            <span data-l="en">
              <span className={thin}>
                Our 
              </span>
              <b>
                Vision
              </b>
            </span>
            <span data-l="ar">
              <b>
                رؤيتنا
              </b>
            </span>
          </h3>
          <p className={body} data-l="en">
            To become one of the Middle East's most respected independent production companies, recognized globally for producing cinematic content that celebrates culture, preserves heritage, and elevates Arab storytelling to international audiences.
          </p>
          <p className={body} data-l="ar">
            أن نصبح واحدة من أكثر شركات الإنتاج المستقلة احترامًا في الشرق الأوسط، وأن نحظى باعتراف عالمي بإنتاج محتوى سينمائي يحتفي بالثقافة، ويحافظ على التراث، ويرتقي بسرد القصص العربية إلى الجماهير العالمية.
          </p>
        </div>
      </div>
      <div className={`${vmItem} ${rv} ${d[1]}`} data-rv>
        <svg className={vmIco}>
          <use href="#i-target" />
        </svg>
        <div>
          <h3 className={vmH3}>
            <span data-l="en">
              <span className={thin}>
                Our 
              </span>
              <b>
                Mission
              </b>
            </span>
            <span data-l="ar">
              <b>
                رسالتنا
              </b>
            </span>
          </h3>
          <p className={body} data-l="en">
            To create exceptional visual experiences through innovative filmmaking, strategic creativity, and uncompromising production quality while building meaningful partnerships with broadcasters, platforms, institutions, and brands around the world.
          </p>
          <p className={body} data-l="ar">
            تقديم تجارب بصرية استثنائية من خلال صناعة أفلام مبتكرة، وإبداع استراتيجي، وجودة إنتاجية لا تقبل التنازل، مع بناء شراكات مؤثرة مع شركات البث والمنصات والمؤسسات والعلامات التجارية حول العالم.
          </p>
        </div>
      </div>
    </div>
    <div className={`${subH} ${rv}`} data-rv>
      <h3 className={subHH3}>
        <span data-l="en">
          <span className={thin}>
            Our 
          </span>
          <span className={red}>
            Values
          </span>
        </span>
        <span data-l="ar">
          <span className={red}>
            قيمنا
          </span>
        </span>
      </h3>
    </div>
    <div className={valuesGrid}>
      <div className={`${valBase} ${rv}`} data-rv>
        <svg className={valIco}>
          <use href="#i-mountain" />
        </svg>
        <h4 className={valH4}>
          <span data-l="en">
            Authenticity
          </span>
          <span data-l="ar">
            الأصالة
          </span>
        </h4>
        <div className={valRule}>
        </div>
        <p className={valP} data-l="en">
          We tell genuine stories with honesty, integrity, and cultural respect.
        </p>
        <p className={valP} data-l="ar">
          نروي قصصًا حقيقية بصدق ونزاهة واحترام للثقافة.
        </p>
      </div>
      <div className={`${valBase} ${rv} ${d[1]}`} data-rv>
        <svg className={valIco}>
          <use href="#i-star" />
        </svg>
        <h4 className={valH4}>
          <span data-l="en">
            Excellence
          </span>
          <span data-l="ar">
            التميز
          </span>
        </h4>
        <div className={valRule}>
        </div>
        <p className={valP} data-l="en">
          Every frame reflects our commitment to the highest creative and technical standards.
        </p>
        <p className={valP} data-l="ar">
          تعكس كل لقطة التزامنا بأعلى المعايير الإبداعية والتقنية.
        </p>
      </div>
      <div className={`${valBase} ${rv} ${d[2]}`} data-rv>
        <svg className={valIco}>
          <use href="#i-bulb" />
        </svg>
        <h4 className={valH4}>
          <span data-l="en">
            Innovation
          </span>
          <span data-l="ar">
            الابتكار
          </span>
        </h4>
        <div className={valRule}>
        </div>
        <p className={valP} data-l="en">
          We embrace new technologies and modern production methodologies without compromising artistic integrity.
        </p>
        <p className={valP} data-l="ar">
          نتبنى أحدث التقنيات ومنهجيات الإنتاج الحديثة دون المساس بالنزاهة الفنية.
        </p>
      </div>
      <div className={`${valBase} ${rv} ${d[3]}`} data-rv>
        <svg className={valIco}>
          <use href="#i-people" />
        </svg>
        <h4 className={valH4}>
          <span data-l="en">
            Collaboration
          </span>
          <span data-l="ar">
            التعاون
          </span>
        </h4>
        <div className={valRule}>
        </div>
        <p className={valP} data-l="en">
          We believe remarkable productions are created through strong partnerships and multidisciplinary teamwork.
        </p>
        <p className={valP} data-l="ar">
          نؤمن بأن الإنتاجات الاستثنائية تُصنع من خلال شراكات قوية وعمل جماعي يجمع مختلف التخصصات.
        </p>
      </div>
      <div className={`${valBase} ${rv} ${d[4]}`} data-rv>
        <svg className={valIco}>
          <use href="#i-leaf" />
        </svg>
        <h4 className={valH4}>
          <span data-l="en">
            Impact
          </span>
          <span data-l="ar">
            التأثير
          </span>
        </h4>
        <div className={valRule}>
        </div>
        <p className={valP} data-l="en">
          We create films that inform, inspire, educate, and leave a lasting legacy.
        </p>
        <p className={valP} data-l="ar">
          نصنع أفلامًا تُثري المعرفة، وتُلهم، وتُثقف، وتترك إرثًا مستدامًا.
        </p>
      </div>
    </div>
    <div className={`${commitBox} ${rv}`} data-rv>
      <span className={`${slashBase} ${slashTr}`} aria-hidden="true">
      </span>
      <span className={`${slashBase} ${slashBl}`} aria-hidden="true">
      </span>
      <svg className={commitIco}>
        <use href="#i-hand" />
      </svg>
      <div className="max-[900px]:relative max-[900px]:z-[1]">
        <h3 className={commitH3}>
          <span data-l="en">
            <span className={thin}>
              Our 
            </span>
            <span className={red}>
              Commitment
            </span>
          </span>
          <span data-l="ar">
            <span className={red}>
              التزامنا
            </span>
          </span>
        </h3>
        <div data-l="en">
          <p className={commitP}>
            At Spirit Media Production, we are committed to creating films that transcend entertainment.
          </p>
          <p className={commitP2}>
            We produce stories that preserve heritage, amplify voices, celebrate creativity, and connect audiences through the universal language of cinema.
          </p>
          <p className={commitP2}>
            Every project reflects our belief that exceptional filmmaking has the power to inspire dialogue, shape perspectives, and become part of cultural history.
          </p>
          <p className={signP}>
            Spirit Media Production — 
            <span>
              Crafting Stories. Creating Impact. Preserving Legacy.
            </span>
          </p>
        </div>
        <div data-l="ar">
          <p className={commitP}>
            في سبريت للإنتاج الفني، نلتزم بصناعة أفلام تتجاوز حدود الترفيه.
          </p>
          <p className={commitP2}>
            ننتج قصصًا تحافظ على التراث، وتمنح الأصوات مساحة للتعبير، وتحتفي بالإبداع، وتربط الجماهير من خلال اللغة العالمية للسينما.
          </p>
          <p className={commitP2}>
            يعكس كل مشروع إيماننا بأن صناعة الأفلام الاستثنائية قادرة على إلهام الحوار، وتشكيل وجهات النظر، وأن تصبح جزءًا من التاريخ الثقافي.
          </p>
          <p className={signP}>
            سبريت للإنتاج الفني — 
            <span>
              نصوغ القصص. نصنع التأثير. نحافظ على الإرث.
            </span>
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
<section className={`${sec} relative overflow-hidden border-t border-line`} id="industries">
  <figure className={cornerImg} aria-hidden="true">
    <Image fill sizes="(max-width: 900px) 100vw, 54vw" src="/assets/img/home/industries.webp" alt="" />
    <span className={cornerCut}>
    </span>
  </figure>
  <div className={`${wrap} relative z-[1]`}>
    <div className={`${tag} ${lab} ${rv} mb-7`} data-rv>
      <span data-l="en">
        03 — Industries
      </span>
      <span data-l="ar">
        ٠٣ — القطاعات
      </span>
    </div>
    <div className={`${hblock} ${rv} ${d[1]}`} data-rv>
      <h2 className={`${h2} [&_[data-l]>span]:block`}>
        <span data-l="en">
          <span>
            Industries
          </span>
          <span className={red}>
            We Serve
          </span>
        </span>
        <span data-l="ar">
          <span>
            القطاعات
          </span>
          <span className={red}>
            التي نخدمها
          </span>
        </span>
      </h2>
      <p className={`${lead} mt-[22px]`} data-l="en">
        We partner with a diverse range of industries, bringing powerful stories to the world through the universal language of cinema.
      </p>
      <p className={`${lead} mt-[22px]`} data-l="ar">
        نتعاون مع مجموعة متنوعة من القطاعات، لنقدّم قصصًا مؤثرة إلى العالم من خلال اللغة العالمية للسينما.
      </p>
    </div>
    <div className={indGrid}>
      <div className={`${indBase} ${rv}`} data-rv>
        <svg className={indIco}>
          <use href="#i-tv" />
        </svg>
        <p className={indP}>
          <span data-l="en">
            Television Networks
          </span>
          <span data-l="ar">
            شبكات وقنوات التلفزيون
          </span>
        </p>
      </div>
      <div className={`${indBase} ${rv} ${d[1]}`} data-rv>
        <svg className={indIco}>
          <use href="#i-cloud" />
        </svg>
        <p className={indP}>
          <span data-l="en">
            Streaming Platforms
          </span>
          <span data-l="ar">
            منصات البث الرقمي
          </span>
        </p>
      </div>
      <div className={`${indBase} ${rv} ${d[2]}`} data-rv>
        <svg className={indIco}>
          <use href="#i-gov" />
        </svg>
        <p className={indP}>
          <span data-l="en">
            Government Institutions
          </span>
          <span data-l="ar">
            المؤسسات والجهات الحكومية
          </span>
        </p>
      </div>
      <div className={`${indBase} ${rv} ${d[3]}`} data-rv>
        <svg className={indIco}>
          <use href="#i-culture" />
        </svg>
        <p className={indP}>
          <span data-l="en">
            Ministries of Culture 
            &amp;
             Tourism
          </span>
          <span data-l="ar">
            وزارات الثقافة والسياحة
          </span>
        </p>
      </div>
      <div className={`${indBase} ${rv} ${d[4]}`} data-rv>
        <svg className={indIco}>
          <use href="#i-museum" />
        </svg>
        <p className={indP}>
          <span data-l="en">
            Museums 
            &amp;
             Cultural Organizations
          </span>
          <span data-l="ar">
            المتاحف والمؤسسات والمنظمات الثقافية
          </span>
        </p>
      </div>
      <div className={`${indBase} ${rv}`} data-rv>
        <svg className={indIco}>
          <use href="#i-ngo" />
        </svg>
        <p className={indP}>
          <span data-l="en">
            International NGOs
          </span>
          <span data-l="ar">
            المنظمات الدولية غير الحكومية
          </span>
        </p>
      </div>
      <div className={`${indBase} ${rv} ${d[1]}`} data-rv>
        <svg className={indIco}>
          <use href="#i-corp" />
        </svg>
        <p className={indP}>
          <span data-l="en">
            Corporate Brands
          </span>
          <span data-l="ar">
            الشركات والعلامات التجارية
          </span>
        </p>
      </div>
      <div className={`${indBase} ${rv} ${d[2]}`} data-rv>
        <svg className={indIco}>
          <use href="#i-mega" />
        </svg>
        <p className={indP}>
          <span data-l="en">
            Advertising Agencies
          </span>
          <span data-l="ar">
            وكالات الإعلان
          </span>
        </p>
      </div>
      <div className={`${indBase} ${rv} ${d[3]}`} data-rv>
        <svg className={indIco}>
          <use href="#i-cap" />
        </svg>
        <p className={indP}>
          <span data-l="en">
            Educational Institutions
          </span>
          <span data-l="ar">
            المؤسسات التعليمية
          </span>
        </p>
      </div>
      <div className={`${indBase} ${rv} ${d[4]}`} data-rv>
        <svg className={indIco}>
          <use href="#i-music" />
        </svg>
        <p className={indP}>
          <span data-l="en">
            Music 
            &amp;
             Entertainment Industry
          </span>
          <span data-l="ar">
            قطاع الموسيقى والترفيه
          </span>
        </p>
      </div>
    </div>
    <figure className={`${bandBox} ${rv}`} data-rv aria-hidden="true">
      <Image fill sizes="(max-width: 900px) 92vw, 90vw" src="/assets/img/home/studio-band.webp" alt="" />
      <span className={bandCutL}>
      </span>
      <span className={bandCutR}>
      </span>
    </figure>
  </div>
</section>
<section className={`${sec} relative overflow-hidden border-t border-line`} id="why">
  <figure className={cornerImg} aria-hidden="true">
    <Image fill sizes="(max-width: 900px) 100vw, 54vw" className="[object-position:center_75%]" src="/assets/img/home/why.webp" alt="" />
    <span className={cornerCut}>
    </span>
  </figure>
  <div className={`${wrap} relative z-[1]`}>
    <div className={`${tag} ${lab} ${rv} mb-7`} data-rv>
      <span data-l="en">
        04 — Why Us
      </span>
      <span data-l="ar">
        ٠٤ — لماذا نحن
      </span>
    </div>
    <div className={`${hblock} ${rv} ${d[1]}`} data-rv>
      <h2 className={`${h2} [&_[data-l]>span]:block`}>
        <span data-l="en">
          <span className={thin}>
            Why
          </span>
          <span className={red}>
            Spirit Media Production
          </span>
        </span>
        <span data-l="ar">
          <span className={thin}>
            لماذا
          </span>
          <span className={red}>
            سبريت للإنتاج الفني؟
          </span>
        </span>
      </h2>
    </div>
    <div className={whyGrid}>
      <div className={`${whyBase} ${rv}`} data-rv>
        <span className={whyN}>
          01
        </span>
        <svg className={whyIco}>
          <use href="#i-calendar" />
        </svg>
        <div className={whyRule}>
        </div>
        <p className={whyP} data-l="en">
          More than a decade of production excellence.
        </p>
        <p className={whyP} data-l="ar">
          أكثر من عقد من الخبرة والتميز في مجال الإنتاج.
        </p>
      </div>
      <div className={`${whyBase} ${rv} ${d[1]}`} data-rv>
        <span className={whyN}>
          02
        </span>
        <svg className={whyIco}>
          <use href="#i-clap" />
        </svg>
        <div className={whyRule}>
        </div>
        <p className={whyP} data-l="en">
          International-standard cinematic workflows.
        </p>
        <p className={whyP} data-l="ar">
          اعتماد أساليب عمل سينمائية وفق أعلى المعايير الدولية.
        </p>
      </div>
      <div className={`${whyBase} ${rv} ${d[2]}`} data-rv>
        <span className={whyN}>
          03
        </span>
        <svg className={whyIco}>
          <use href="#i-docu" />
        </svg>
        <div className={whyRule}>
        </div>
        <p className={whyP} data-l="en">
          Specialized expertise in documentary filmmaking and cultural storytelling.
        </p>
        <p className={whyP} data-l="ar">
          خبرة متخصصة في صناعة الأفلام الوثائقية وسرد القصص الثقافية.
        </p>
      </div>
      <div className={`${whyBase} ${rv} ${d[3]}`} data-rv>
        <span className={whyN}>
          04
        </span>
        <svg className={whyIco}>
          <use href="#i-target" />
        </svg>
        <div className={whyRule}>
        </div>
        <p className={whyP} data-l="en">
          End-to-end production capabilities from concept to global delivery.
        </p>
        <p className={whyP} data-l="ar">
          قدرات إنتاجية متكاملة تمتد من تطوير الفكرة وحتى التسليم العالمي.
        </p>
      </div>
      <div className={`${whyBase} ${rv}`} data-rv>
        <span className={whyN}>
          05
        </span>
        <svg className={whyIco}>
          <use href="#i-people" />
        </svg>
        <div className={whyRule}>
        </div>
        <p className={whyP} data-l="en">
          Experienced creative and technical professionals.
        </p>
        <p className={whyP} data-l="ar">
          فريق من الكفاءات الإبداعية والتقنية ذات الخبرة.
        </p>
      </div>
      <div className={`${whyBase} ${rv} ${d[1]}`} data-rv>
        <span className={whyN}>
          06
        </span>
        <svg className={whyIco}>
          <use href="#i-post" />
        </svg>
        <div className={whyRule}>
        </div>
        <p className={whyP} data-l="en">
          Premium post-production and cinematic finishing.
        </p>
        <p className={whyP} data-l="ar">
          خدمات متقدمة في مرحلة ما بعد الإنتاج وإنهاء الأعمال بجودة سينمائية.
        </p>
      </div>
      <div className={`${whyBase} ${rv} ${d[2]}`} data-rv>
        <span className={whyN}>
          07
        </span>
        <svg className={whyIco}>
          <use href="#i-hand" />
        </svg>
        <div className={whyRule}>
        </div>
        <p className={whyP} data-l="en">
          Reliable execution for international broadcasters and institutional partners.
        </p>
        <p className={whyP} data-l="ar">
          تنفيذ احترافي وموثوق للمشروعات لصالح شركات البث الدولية والشركاء من المؤسسات.
        </p>
      </div>
      <div className={`${whyBase} ${rv} ${d[3]}`} data-rv>
        <span className={whyN}>
          08
        </span>
        <svg className={whyIco}>
          <use href="#i-badge" />
        </svg>
        <div className={whyRule}>
        </div>
        <p className={whyP} data-l="en">
          A proven commitment to quality, authenticity, and visual excellence.
        </p>
        <p className={whyP} data-l="ar">
          التزام راسخ بالجودة والأصالة والتميز البصري.
        </p>
      </div>
    </div>
  </div>
</section>
<section className={`${sec} relative overflow-hidden border-t border-line`} id="expertise">
  <div className={`${wrap} relative z-[1]`}>
    <div className={`${tag} ${lab} ${rv} mb-7`} data-rv>
      <span data-l="en">
        05 — Expertise
      </span>
      <span data-l="ar">
        ٠٥ — خبراتنا
      </span>
    </div>
    <div className={`${hblock} ${rv} ${d[1]}`} data-rv>
      <h2 className={`${h2} [&_[data-l]>span]:block`}>
        <span data-l="en">
          <span className={thin}>
            Our
          </span>
          <span className={red}>
            Expertise
          </span>
        </span>
        <span data-l="ar">
          <span className={thin}>
            خبراتنا
          </span>
          <span className={red}>
            الأساسية
          </span>
        </span>
      </h2>
      <p className={`${lead} mt-[22px]`} data-l="en">
        We provide fully integrated production services across every stage of the creative process.
      </p>
      <p className={`${lead} mt-[22px]`} data-l="ar">
        نقدم خدمات إنتاج متكاملة تغطي جميع مراحل العملية الإبداعية، بدءًا من تطوير الفكرة وحتى إنتاج وتسليم المحتوى بجودة احترافية.
      </p>
    </div>
    <div className={expTrackHome} data-rv id="track">
      <div className={`${stageHome} ${rv}`} data-rv>
        <div className={numHome}>
          01
        </div>
        <svg className={stageIcoHome}>
          <use href="#i-bulb" />
        </svg>
        <h4 className={stageH4Home}>
          <span data-l="en">
            Original Content Development
          </span>
          <span data-l="ar">
            تطوير المحتوى الأصلي
          </span>
        </h4>
        <div className={stageRuleHome}>
        </div>
        <ul className={stageListHome} data-l="en">
          <li className={stageLiHome}>
            Research 
            &amp;
             Development
          </li>
          <li className={stageLiHome}>
            Creative Concepts
          </li>
          <li className={stageLiHome}>
            Documentary Development
          </li>
          <li className={stageLiHome}>
            Scriptwriting
          </li>
          <li className={stageLiHome}>
            Editorial Strategy
          </li>
          <li className={stageLiHome}>
            Historical 
            &amp;
             Cultural Research
          </li>
        </ul>
        <ul className={stageListHome} data-l="ar">
          <li className={stageLiHome}>
            البحث والتطوير
          </li>
          <li className={stageLiHome}>
            تطوير الأفكار الإبداعية
          </li>
          <li className={stageLiHome}>
            تطوير الأفلام الوثائقية
          </li>
          <li className={stageLiHome}>
            كتابة السيناريو
          </li>
          <li className={stageLiHome}>
            الاستراتيجية التحريرية
          </li>
          <li className={stageLiHome}>
            البحث التاريخي والثقافي
          </li>
        </ul>
      </div>
      <div className={`${stageHome} ${rv} ${d[1]}`} data-rv>
        <div className={numHome}>
          02
        </div>
        <svg className={stageIcoHome}>
          <use href="#i-clap" />
        </svg>
        <h4 className={stageH4Home}>
          <span data-l="en">
            Production
          </span>
          <span data-l="ar">
            الإنتاج
          </span>
        </h4>
        <div className={stageRuleHome}>
        </div>
        <ul className={stageListHome} data-l="en">
          <li className={stageLiHome}>
            Documentary Films
          </li>
          <li className={stageLiHome}>
            Television Programs
          </li>
          <li className={stageLiHome}>
            Commercials
          </li>
          <li className={stageLiHome}>
            Corporate Films
          </li>
          <li className={stageLiHome}>
            Brand Storytelling
          </li>
          <li className={stageLiHome}>
            Concert 
            &amp;
             Live Event Production
          </li>
          <li className={stageLiHome}>
            Short Films
          </li>
          <li className={stageLiHome}>
            Digital Originals
          </li>
          <li className={stageLiHome}>
            Animation 
            &amp;
             Motion Graphics
          </li>
        </ul>
        <ul className={stageListHome} data-l="ar">
          <li className={stageLiHome}>
            إنتاج الأفلام الوثائقية
          </li>
          <li className={stageLiHome}>
            إنتاج البرامج التلفزيونية
          </li>
          <li className={stageLiHome}>
            إنتاج الإعلانات التجارية
          </li>
          <li className={stageLiHome}>
            إنتاج الأفلام السينمائية
          </li>
          <li className={stageLiHome}>
            سرد قصص العلامات التجارية
          </li>
          <li className={stageLiHome}>
            إنتاج الحفلات والفعاليات المباشرة
          </li>
          <li className={stageLiHome}>
            إنتاج الأفلام القصيرة
          </li>
          <li className={stageLiHome}>
            إنتاج المحتوى الرقمي الأصلي
          </li>
          <li className={stageLiHome}>
            الرسوم المتحركة والموشن جرافيك
          </li>
        </ul>
      </div>
      <div className={`${stageHome} ${rv} ${d[2]}`} data-rv>
        <div className={numHome}>
          03
        </div>
        <svg className={stageIcoHome}>
          <use href="#i-gear" />
        </svg>
        <h4 className={stageH4Home}>
          <span data-l="en">
            Production Services
          </span>
          <span data-l="ar">
            خدمات الإنتاج
          </span>
        </h4>
        <div className={stageRuleHome}>
        </div>
        <ul className={stageListHome} data-l="en">
          <li className={stageLiHome}>
            Executive Production
          </li>
          <li className={stageLiHome}>
            Line Production
          </li>
          <li className={stageLiHome}>
            Production Management
          </li>
          <li className={stageLiHome}>
            Location Management
          </li>
          <li className={stageLiHome}>
            Casting Coordination
          </li>
          <li className={stageLiHome}>
            Equipment 
            &amp;
             Crew Management
          </li>
        </ul>
        <ul className={stageListHome} data-l="ar">
          <li className={stageLiHome}>
            الإنتاج التنفيذي
          </li>
          <li className={stageLiHome}>
            إدارة مواقع التصوير (التصاريح الأمنية والموافقات)
          </li>
          <li className={stageLiHome}>
            تنسيق اختيار المواهب
          </li>
          <li className={stageLiHome}>
            إدارة المعدات وفرق العمل
          </li>
        </ul>
      </div>
      <div className={`${stageHome} ${rv} ${d[3]}`} data-rv>
        <div className={numHome}>
          04
        </div>
        <svg className={stageIcoHome}>
          <use href="#i-camera" />
        </svg>
        <h4 className={stageH4Home}>
          <span data-l="en">
            Cinematography
          </span>
          <span data-l="ar">
            التصوير السينمائي
          </span>
        </h4>
        <div className={stageRuleHome}>
        </div>
        <ul className={stageListHome} data-l="en">
          <li className={stageLiHome}>
            Multi-Camera Production
          </li>
          <li className={stageLiHome}>
            Cinema Camera Systems
          </li>
          <li className={stageLiHome}>
            Drone Cinematography
          </li>
          <li className={stageLiHome}>
            Studio 
            &amp;
             Location Production
          </li>
          <li className={stageLiHome}>
            Lighting Design
          </li>
          <li className={stageLiHome}>
            Visual Direction
          </li>
        </ul>
        <ul className={stageListHome} data-l="ar">
          <li className={stageLiHome}>
            الإنتاج متعدد الكاميرات
          </li>
          <li className={stageLiHome}>
            أنظمة كاميرات السينما الاحترافية
          </li>
          <li className={stageLiHome}>
            التصوير السينمائي بالطائرات بدون طيار
          </li>
          <li className={stageLiHome}>
            التصوير داخل الاستوديو وفي مواقع التصوير
          </li>
          <li className={stageLiHome}>
            تصميم الإضاءة
          </li>
          <li className={stageLiHome}>
            الإخراج البصري
          </li>
        </ul>
      </div>
      <div className={`${stageHome} ${rv} ${d[4]}`} data-rv>
        <div className={numHome}>
          05
        </div>
        <svg className={stageIcoHome}>
          <use href="#i-cut" />
        </svg>
        <h4 className={stageH4Home}>
          <span data-l="en">
            Post Production
          </span>
          <span data-l="ar">
            ما بعد الإنتاج
          </span>
        </h4>
        <div className={stageRuleHome}>
        </div>
        <ul className={stageListHome} data-l="en">
          <li className={stageLiHome}>
            Editing
          </li>
          <li className={stageLiHome}>
            Cinematic Color Grading
          </li>
          <li className={stageLiHome}>
            Sound Design
          </li>
          <li className={stageLiHome}>
            Audio Mixing
          </li>
          <li className={stageLiHome}>
            Motion Graphics
          </li>
          <li className={stageLiHome}>
            Visual Effects
          </li>
          <li className={stageLiHome}>
            Mastering 
            &amp;
             Delivery
          </li>
        </ul>
        <ul className={stageListHome} data-l="ar">
          <li className={stageLiHome}>
            المونتاج
          </li>
          <li className={stageLiHome}>
            التلوين
          </li>
          <li className={stageLiHome}>
            التصميم الصوتي
          </li>
          <li className={stageLiHome}>
            المكساج الصوتي
          </li>
          <li className={stageLiHome}>
            الموشن جرافيك
          </li>
          <li className={stageLiHome}>
            المؤثرات البصرية
          </li>
          <li className={stageLiHome}>
            الماسترينج والتسليم النهائي
          </li>
        </ul>
      </div>
      <div className={`${stageHome} ${rv} ${d[4]}`} data-rv>
        <div className={numHome}>
          06
        </div>
        <svg className={stageIcoHome}>
          <use href="#i-globe" />
        </svg>
        <h4 className={stageH4Home}>
          <span data-l="en">
            Distribution
          </span>
          <span data-l="ar">
            التوزيع
          </span>
        </h4>
        <div className={stageRuleHome}>
        </div>
        <ul className={stageListHome} data-l="en">
          <li className={stageLiHome}>
            Broadcast Delivery
          </li>
          <li className={stageLiHome}>
            Digital Distribution
          </li>
          <li className={stageLiHome}>
            Festival Submission
          </li>
          <li className={stageLiHome}>
            Archive Management
          </li>
          <li className={stageLiHome}>
            International Content Delivery
          </li>
        </ul>
        <ul className={stageListHome} data-l="ar">
          <li className={stageLiHome}>
            تسليم المحتوى للقنوات والمنصات
          </li>
          <li className={stageLiHome}>
            التوزيع الرقمي
          </li>
        </ul>
      </div>
    </div>
  </div>
</section>
<section className={ctaSection} id="contact">
  <Image fill sizes="100vw" className={ctaPhoto} src="/assets/img/home/crew-red.webp" alt="" />
  <div className={ctaShade} aria-hidden="true">
  </div>
  <div className={smokePhoto} aria-hidden="true">
  </div>
  <div className={lensBox} aria-hidden="true">
    <i className={`${lensRingHome} inset-0 border-2 [border-color:rgba(226,69,79,.55)] ${lensShadowHome}`}>
    </i>
    <i className={`${lensRingHome} inset-[8%] border [border-color:rgba(226,69,79,.35)] ${lensShadowHome}`}>
    </i>
    <i className={`${lensRingHome} inset-[17%] border-[3px] [border-color:rgba(196,16,29,.7)] ${lensShadowHome}`}>
    </i>
    <i className={`${lensRingHome} inset-[27%] border-2 [border-color:rgba(226,69,79,.25)] ${lensShadowHome}`}>
    </i>
    <i className={`${lensRingHome} inset-[36%] border-2 [border-color:rgba(255,120,120,.4)] [background:radial-gradient(circle,rgba(196,16,29,.9),rgba(155,10,17,.45)_45%,rgba(0,0,0,.9)_70%)] ${lensShadowHome}`}>
    </i>
    <i className={`${lensRingHome} inset-[45%] border-0 [background:radial-gradient(circle_at_40%_40%,rgba(255,180,170,.6),transparent_55%)] [box-shadow:none]`}>
    </i>
  </div>
  <div className={grainHome} aria-hidden="true">
  </div>
  <div className={wrap}>
    <div className={ctaIn}>
      <p className={`${lab} mb-[22px] text-red-tx ${rv}`} data-rv>
        <span data-l="en">
          Your Story Deserves to Be Told
        </span>
        <span data-l="ar">
          قصتك تستحق أن تُروى
        </span>
      </p>
      <h2 className={`${ctaH2Home} ${rv} ${d[1]}`} data-rv>
        <span data-l="en">
          And it deserves to be told the way it truly deserves
          <em>
            .
          </em>
        </span>
        <span data-l="ar">
          وتستحق أن تُحكى بالأسلوب الذي يليق بها حقًا
          <em>
            .
          </em>
        </span>
      </h2>
      <div className={`${ctaRuleHome} ${rv} ${d[2]}`} data-rv>
      </div>
      <p className={`max-w-[52ch] text-[rgba(244,241,234,.78)] ${rv} ${d[2]}`} data-rv data-l="en">
        We tell stories through a lens that makes a difference, turning ideas into inspiring cinematic and documentary work that leaves a lasting impression on its audience.
      </p>
      <p className={`max-w-[52ch] text-[rgba(244,241,234,.78)] ${rv} ${d[2]}`} data-rv data-l="ar">
        نحن نروي القصص من خلال عدسة تصنع الفارق؛ لنحوّل الأفكار إلى أعمال سينمائية ووثائقية ملهمة تترك أثرًا خالدًا في وجدان الجمهور.
      </p>
      <a className={`${btn} ${rv} ${d[3]}`} data-rv href={`/${lang}/contact`}>
        <span data-l="en">
          Contact Us
        </span>
        <span data-l="ar">
          تواصل معنا
        </span>
        <svg className={btnIcon} viewBox="0 0 24 24">
          <path d="M4 12h15M13 6l6 6-6 6" />
        </svg>
      </a>
    </div>
  </div>
</section>
      </main>
    </>
  );
}

export function HomeSprite() {
  return (
    <>
<svg width="0" height="0" style={{position: 'absolute'}} aria-hidden="true">
  <defs>
    <symbol id="i-eye" viewBox="0 0 48 48">
      <path d="M3 24C10 13 17 9 24 9s14 4 21 15c-7 11-14 15-21 15S10 35 3 24Z" />
      <circle cx="24" cy="24" r="8.5" fill="#C4101D" stroke="none" />
      <circle cx="24" cy="24" r="3.6" fill="#0B0B0C" stroke="none" />
      <circle cx="21.6" cy="21.4" r="1.4" fill="#F4F1EA" stroke="none" />
    </symbol>
    <symbol id="i-target" viewBox="0 0 48 48">
      <circle cx="22" cy="26" r="17" />
      <circle cx="22" cy="26" r="10.5" />
      <circle cx="22" cy="26" r="4.6" fill="#C4101D" stroke="none" />
      <path d="M22 26 40 8" stroke="#C4101D" strokeWidth="2.2" />
      <path d="M36 5v7h7" stroke="#C4101D" strokeWidth="2.2" />
    </symbol>
    <symbol id="i-mountain" viewBox="0 0 48 48">
      <path d="M3 41 18 15l8 12 6-9 13 23Z" />
      <path d="M18 15l-5.6 9.7 3.6-1.7 2.6 2.6 2.8-2.9Z" fill="#C4101D" stroke="#C4101D" />
      <path d="M32 18l-3.3 5 2.4-.8 1.7 1.6 1.6-1.6Z" fill="#C4101D" stroke="#C4101D" />
    </symbol>
    <symbol id="i-star" viewBox="0 0 48 48">
      <polygon points="24.0,6.0 28.6,18.7 42.1,19.1 31.4,27.4 35.2,40.4 24.0,32.8 12.8,40.4 16.6,27.4 5.9,19.1 19.4,18.7" fill="#C4101D" stroke="#C4101D" />
      <path d="M24 6v26.8M24 25l11.2 15.4M24 25l18.1-5.9M24 25 5.9 19.1M24 25 12.8 40.4" stroke="#0B0B0C" strokeWidth=".9" opacity=".55" />
      <polygon points="24.0,6.0 28.6,18.7 42.1,19.1 31.4,27.4 35.2,40.4 24.0,32.8 24,25" fill="#9B0A11" stroke="none" opacity=".7" />
    </symbol>
    <symbol id="i-bulb" viewBox="0 0 48 48">
      <path d="M17 31c-5-4-6-11-3-16 2-4 6-6 10-6s8 2 10 6c3 5 2 12-3 16v4H17Z" />
      <path d="M19 39h10M21 43h6" />
      <path d="M20 27l4-7 4 7" stroke="#C4101D" strokeWidth="2" />
      <path d="M24 2v3M9 8l2.4 2.2M39 8l-2.4 2.2M4 20h3M41 20h3" stroke="#C4101D" strokeWidth="2" />
    </symbol>
    <symbol id="i-people" viewBox="0 0 48 48">
      <circle cx="24" cy="13" r="5.5" fill="#C4101D" stroke="none" />
      <path d="M14 40c0-9 4.5-13 10-13s10 4 10 13Z" fill="#C4101D" stroke="none" />
      <circle cx="10" cy="18" r="4.2" />
      <circle cx="38" cy="18" r="4.2" />
      <path d="M2 39c0-7 3.5-11 8-11 2.2 0 3.9.8 5.2 2.2M46 39c0-7-3.5-11-8-11-2.2 0-3.9.8-5.2 2.2" />
    </symbol>
    <symbol id="i-leaf" viewBox="0 0 48 48">
      <path d="M25 43C13 33 15 15 33 5c6 15 3 29-8 38Z" fill="#C4101D" stroke="#C4101D" />
      <path d="M25 43c0-12 2.4-24 8-36" stroke="#0B0B0C" strokeWidth="1.3" />
      <path d="M22 43C11 40 6 30 10 19c8 4 12 12 12 24Z" />
    </symbol>
    <symbol id="i-hand" viewBox="0 0 48 48">
      <path d="M2 17h7v15H2" />
      <path d="M46 17h-7v15h7Z" fill="#C4101D" stroke="#C4101D" />
      <path d="M9 19l8-4 8 3M39 19l-8-3-11 7c-1.6 1.2-.6 3.8 1.6 3.4L28 24l9 7" />
      <path d="M9 30l9 7c1.6 1.4 3.8 1.4 5.2 0M37 31l-9 7c-1.8 1.4-4.2 1.2-5.6-.4M16 34l3-3M20 37l3-3.4M24 38l2.6-3" />
    </symbol>
    <symbol id="i-tv" viewBox="0 0 48 48">
      <rect x="5" y="12" width="38" height="27" rx="1.5" />
      <path d="M17 4l7 8 7-8M15 44h18" />
      <path d="M20 19l11 6.5L20 32Z" fill="#C4101D" stroke="#C4101D" />
    </symbol>
    <symbol id="i-cloud" viewBox="0 0 48 48">
      <path d="M14 37h22c6 0 9.5-5 7.6-10-1.2-3.6-4.8-5.6-8.6-5C34 15 28.4 11 22 12.6 17 14 14.6 18 15 22c-5 0-8.4 4-7.6 9 .7 3.6 3.6 6 6.6 6Z" />
      <path d="M21 23l9 5.5L21 34Z" fill="#C4101D" stroke="#C4101D" />
    </symbol>
    <symbol id="i-gov" viewBox="0 0 48 48">
      <path d="M5 16 24 5l19 11Z" fill="#C4101D" stroke="#C4101D" />
      <path d="M7 19h34M11 22v14M19 22v14M29 22v14M37 22v14M8 37h32M5 42h38" />
    </symbol>
    <symbol id="i-culture" viewBox="0 0 48 48">
      <path d="M3 42 15 23l12 19Z" fill="#C4101D" stroke="#C4101D" />
      <path d="M29 16h12M31 16v26M39 16v26M28 42h16" />
      <path d="M35 12c-2-5-7-6-10-3M35 12c1-5 6-7 10-4M35 12c-4-1-7 1-8 4M35 12c4-1 7 1 8 4" />
    </symbol>
    <symbol id="i-museum" viewBox="0 0 48 48">
      <path d="M4 18 24 6l20 12M9 18v24h30V18M4 42h40" />
      <path d="M20 22h8l-1 3c4 2 5.4 8 2.6 12H18.4c-2.8-4-1.4-10 2.6-12Z" fill="#C4101D" stroke="#C4101D" />
    </symbol>
    <symbol id="i-ngo" viewBox="0 0 48 48">
      <circle cx="24" cy="19" r="11.5" />
      <ellipse cx="24" cy="19" rx="5" ry="11.5" />
      <path d="M12.5 19h23" />
      <path d="M3 30c4.6 0 8.4 3.6 12 8h18c3.6-4.4 7.4-8 12-8 0 7-6 14-21 14S3 37 3 30Z" fill="#C4101D" stroke="#C4101D" />
    </symbol>
    <symbol id="i-corp" viewBox="0 0 48 48">
      <path d="M8 42V22h6v20M17 42V13h6v29M26 42V18h6v24" />
      <path d="M35 42V6h6v36Z" fill="#C4101D" stroke="#C4101D" />
      <path d="M4 42h40" />
    </symbol>
    <symbol id="i-mega" viewBox="0 0 48 48">
      <path d="M7 19h8l17-10v28L15 27H7Z" />
      <path d="M32 9v28l-6-3.5V12.5Z" fill="#C4101D" stroke="#C4101D" />
      <path d="M11 27l3 11h5l-3-11" />
      <path d="M37 16l6-3M37 23h7M37 30l6 3" stroke="#C4101D" strokeWidth="2" />
    </symbol>
    <symbol id="i-cap" viewBox="0 0 48 48">
      <path d="M2 19 24 9l22 10-22 10Z" fill="#C4101D" stroke="#C4101D" />
      <path d="M11 24v10c0 4.5 26 4.5 26 0V24M43 20.5V33M41 33h4" />
    </symbol>
    <symbol id="i-music" viewBox="0 0 48 48">
      <path d="M16 32V9l16-4v20" stroke="#C4101D" strokeWidth="2.2" />
      <circle cx="11.5" cy="32.5" r="5" fill="#C4101D" stroke="#C4101D" />
      <circle cx="34" cy="34" r="10" />
      <circle cx="34" cy="34" r="2" />
      <circle cx="34" cy="28" r="2" />
      <circle cx="34" cy="40" r="2" />
      <circle cx="28" cy="34" r="2" />
      <circle cx="40" cy="34" r="2" />
    </symbol>
    <symbol id="i-calendar" viewBox="0 0 48 48">
      <rect x="4" y="9" width="34" height="30" rx="1.5" />
      <path d="M4 17h34M13 5v8M29 5v8M10 23h3M17 23h3M24 23h3M10 30h3M17 30h3" />
      <circle cx="36" cy="35" r="9" fill="#C4101D" stroke="#C4101D" />
      <path d="M36 30v5.4l3.4 2.2" stroke="#0B0B0C" strokeWidth="1.8" />
    </symbol>
    <symbol id="i-clap" viewBox="0 0 48 48">
      <rect x="5" y="20" width="38" height="22" rx="1" />
      <path d="M5 20 7 11l36-5 1 7Z" />
      <path d="M13 10l5 8M22 9l5 8M31 7.6l5 8" stroke="#C4101D" strokeWidth="2.4" />
      <path d="M11 27h26M11 33h18" />
    </symbol>
    <symbol id="i-docu" viewBox="0 0 48 48">
      <rect x="3" y="11" width="29" height="25" rx="1" />
      <path d="M3 16h29M3 31h29M8 11v5M14 11v5M20 11v5M26 11v5M8 31v5M14 31v5M20 31v5M26 31v5" />
      <path d="M14 19.5l7 4-7 4Z" fill="#C4101D" stroke="#C4101D" />
      <path d="M30 42c0-12 7-20 16-23 0 12-6 20-16 23Z" fill="#C4101D" stroke="#C4101D" />
      <path d="M30 42c3-8 7-13 12-17" stroke="#0B0B0C" strokeWidth="1.2" />
    </symbol>
    <symbol id="i-route" viewBox="0 0 48 48">
      <circle cx="10" cy="36" r="5" />
      <path d="M15 36h8c5 0 5-8 0-8h-6c-5 0-5-8 0-8h12" strokeDasharray="3 3" />
      <path d="M34 26V6l10 5-10 5" fill="#C4101D" stroke="#C4101D" />
      <path d="M34 26v16M30 42h8" />
    </symbol>
    <symbol id="i-post" viewBox="0 0 48 48">
      <rect x="3" y="7" width="42" height="27" rx="1.5" />
      <path d="M18 43h12M24 34v9M8 28h32M8 24h20" />
      <path d="M26 11v19" stroke="#C4101D" strokeWidth="2" />
      <path d="M9 12l7 4-7 4Z" fill="#C4101D" stroke="#C4101D" />
    </symbol>
    <symbol id="i-badge" viewBox="0 0 48 48">
      <path d="M16 28 11 45l6-3 4 5 3-15M32 28l5 17-6-3-4 5-3-15" />
      <circle cx="24" cy="18" r="13" fill="#C4101D" stroke="#C4101D" />
      <circle cx="24" cy="18" r="9" stroke="#0B0B0C" strokeWidth="1.2" />
      <path d="M24 12.5l1.7 3.6 3.9.4-2.9 2.6.8 3.9-3.5-2-3.5 2 .8-3.9-2.9-2.6 3.9-.4Z" fill="#F4F1EA" stroke="none" />
    </symbol>
    <symbol id="i-gear" viewBox="0 0 48 48">
      <circle cx="24" cy="24" r="15" stroke="#C4101D" strokeWidth="5" strokeDasharray="4.2 5.2" strokeLinecap="butt" />
      <circle cx="24" cy="24" r="12" />
      <circle cx="24" cy="20" r="3.6" />
      <path d="M17 31c1-4 3.8-6 7-6s6 2 7 6" />
    </symbol>
    <symbol id="i-camera" viewBox="0 0 48 48">
      <rect x="4" y="18" width="27" height="18" rx="1.5" />
      <circle cx="12" cy="11" r="5.5" />
      <circle cx="25" cy="11" r="5.5" />
      <path d="M31 23l12-6v20l-12-6Z" fill="#C4101D" stroke="#C4101D" />
      <circle cx="9.5" cy="23" r="1.8" fill="#C4101D" stroke="none" />
      <path d="M14 36l-4 8M21 36l4 8" />
    </symbol>
    <symbol id="i-cut" viewBox="0 0 48 48">
      <rect x="3" y="5" width="42" height="29" rx="1.5" />
      <path d="M18 43h12M24 34v9" />
      <g stroke="#C4101D" strokeWidth="2">
        <circle cx="18.5" cy="25" r="3.6" />
        <circle cx="29.5" cy="25" r="3.6" />
        <path d="M21 22.4 31 10M27 22.4 17 10" />
      </g>
    </symbol>
    <symbol id="i-globe" viewBox="0 0 48 48">
      <circle cx="24" cy="22" r="15" />
      <ellipse cx="24" cy="22" rx="6.5" ry="15" />
      <path d="M9 22h30M11 14h26M11 30h26" />
      <path d="M5 34c6 10 30 12 39-4" stroke="#C4101D" strokeWidth="2.2" />
      <path d="M38 28l6 2 1-6" stroke="#C4101D" strokeWidth="2.2" />
    </symbol>
  </defs>
</svg>
    </>
  );
}
