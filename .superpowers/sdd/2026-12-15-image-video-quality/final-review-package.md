# Final review package — image/video quality (Option A)
No per-task commits (ruling): package = concatenation of the 3 per-task snapshot diffs, which together are exactly this plan's changes. Pre-existing uncommitted refactor in tree is NOT included.
Binary created: public/media/hero-studio-hq.mp4 (5047321 B).



===== task-1-review-package.md =====

BASE: snapshot snapshots/task1-before (no commits per ruling)
HEAD: working tree after Task 1


## next.config.mjs

diff --git a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task1-before/next.config.mjs b/next.config.mjs
index bbd91bd..6269cb0 100644
--- a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task1-before/next.config.mjs
+++ b/next.config.mjs
@@ -3,10 +3,11 @@ const nextConfig = {
   reactStrictMode: true,
   poweredByHeader: false,
   images: {
     // AVIF first (~20-30% smaller than WebP for photos), WebP fallback.
     formats: ['image/avif', 'image/webp'],
+    qualities: [90],
     // Source files keep stable names, so optimized variants can cache long.
     minimumCacheTTL: 604800,
   },
   async headers() {
     return [

## components/Header.jsx


## components/Footer.jsx


## components/pages/Home.jsx

diff --git a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task1-before/components/pages/Home.jsx b/components/pages/Home.jsx
index cb72cb9..633698d 100644
--- a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task1-before/components/pages/Home.jsx
+++ b/components/pages/Home.jsx
@@ -185,11 +185,11 @@ export default function HomeMain({ lang }) {
           </p>
         </div>
       </div>
       <div className={`opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[160ms] sticky top-[110px] max-[900px]:relative max-[900px]:top-0 max-[900px]:order-[-1]`} data-rv>
         <div className="reel-frame group relative aspect-video cursor-pointer overflow-hidden bg-black [&>iframe]:absolute [&>iframe]:inset-0 [&>iframe]:h-full [&>iframe]:w-full [&>iframe]:border-0 max-[900px]:aspect-[5/4]" role="button" tabIndex="0" aria-label="Play the showreel" data-embed="https://drive.google.com/file/d/1DTrPXx-_U_aVDeWHiOchvrIFyH_ulm0p/preview">
-          <Image fill sizes="(max-width: 900px) 100vw, 45vw" className="object-cover [transition:transform_1.4s_var(--ease-home)] group-hover:[transform:scale(1.035)]" src="/assets/img/home/reel-collage.webp" alt="" />
+          <Image quality={90} fill sizes="(max-width: 900px) 100vw, 45vw" className="object-cover [transition:transform_1.4s_var(--ease-home)] group-hover:[transform:scale(1.035)]" src="/assets/img/home/reel-collage.webp" alt="" />
           <span className="absolute start-0 top-0 z-[2] h-1 w-16 bg-red">
           </span>
           <span className="absolute start-0 top-0 z-[2] h-16 w-1 bg-red">
           </span>
           <span className="absolute inset-0 z-[2] m-auto grid aspect-square w-[clamp(72px,9vw,108px)] place-items-center [.playing_&]:hidden" aria-hidden="true">
@@ -222,11 +222,11 @@ export default function HomeMain({ lang }) {
     </div>
   </div>
 </section>
 <section className={`relative py-[clamp(88px,12vw,168px)] overflow-hidden relative overflow-hidden border-t border-line`} id="dna">
   <figure className="absolute end-0 top-0 z-0 m-0 aspect-[21/9] w-[min(54%,820px)] [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)] [mask-image:linear-gradient(to_left,#000_55%,transparent)] [-webkit-mask-image:linear-gradient(to_left,#000_55%,transparent)] rtl:[clip-path:polygon(0_0,82%_0,100%_100%,0_100%)] rtl:[mask-image:linear-gradient(to_right,#000_55%,transparent)] rtl:[-webkit-mask-image:linear-gradient(to_right,#000_55%,transparent)] max-[900px]:relative max-[900px]:mt-[calc(-1*var(--sec))] max-[900px]:-mb-[10%] max-[900px]:w-full max-[900px]:[clip-path:none] max-[900px]:[mask-image:linear-gradient(to_bottom,#000_60%,transparent)] max-[900px]:[-webkit-mask-image:linear-gradient(to_bottom,#000_60%,transparent)] after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(0deg,var(--color-ink)_0%,transparent_45%)] [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>img]:opacity-90" aria-hidden="true">
-    <Image fill sizes="(max-width: 900px) 100vw, 54vw" className="rtl:[transform:scaleX(-1)]" src="/assets/img/home/dna-photo.webp" alt="" />
+    <Image quality={90} fill sizes="(max-width: 900px) 100vw, 54vw" className="rtl:[transform:scaleX(-1)]" src="/assets/img/home/dna-photo.webp" alt="" />
   </figure>
   <div className={`mx-auto w-[min(1320px,100%-2*clamp(16px,4vw,56px))] relative z-[1]`}>
     <div className={`flex items-center gap-[14px] text-red-tx before:h-0.5 before:w-[34px] before:shrink-0 before:bg-red before:content-[""] font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none mb-7`} data-rv>
       <span data-l="en">
         02 ΓÇö Our Creative DNA
@@ -507,11 +507,11 @@ export default function HomeMain({ lang }) {
     </div>
   </div>
 </section>
 <section className={`relative py-[clamp(88px,12vw,168px)] overflow-hidden relative overflow-hidden border-t border-line`} id="industries">
   <figure className="absolute end-0 top-0 z-0 m-0 aspect-[21/9] w-[min(54%,820px)] [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)] [mask-image:linear-gradient(to_left,#000_55%,transparent)] [-webkit-mask-image:linear-gradient(to_left,#000_55%,transparent)] rtl:[clip-path:polygon(0_0,82%_0,100%_100%,0_100%)] rtl:[mask-image:linear-gradient(to_right,#000_55%,transparent)] rtl:[-webkit-mask-image:linear-gradient(to_right,#000_55%,transparent)] max-[900px]:relative max-[900px]:mt-[calc(-1*var(--sec))] max-[900px]:-mb-[10%] max-[900px]:w-full max-[900px]:[clip-path:none] max-[900px]:[mask-image:linear-gradient(to_bottom,#000_60%,transparent)] max-[900px]:[-webkit-mask-image:linear-gradient(to_bottom,#000_60%,transparent)] after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(0deg,var(--color-ink)_0%,transparent_45%)] [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>img]:opacity-90" aria-hidden="true">
-    <Image fill sizes="(max-width: 900px) 100vw, 54vw" className="rtl:[transform:scaleX(-1)]" src="/assets/img/home/industries-photo.webp" alt="" />
+    <Image quality={90} fill sizes="(max-width: 900px) 100vw, 54vw" className="rtl:[transform:scaleX(-1)]" src="/assets/img/home/industries-photo.webp" alt="" />
   </figure>
   <div className={`mx-auto w-[min(1320px,100%-2*clamp(16px,4vw,56px))] relative z-[1]`}>
     <div className={`flex items-center gap-[14px] text-red-tx before:h-0.5 before:w-[34px] before:shrink-0 before:bg-red before:content-[""] font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none mb-7`} data-rv>
       <span data-l="en">
         03 ΓÇö Industries
@@ -683,11 +683,11 @@ export default function HomeMain({ lang }) {
           </span>
         </p>
       </div>
     </div>
     <figure className={`relative m-0 mt-[clamp(48px,6vw,80px)] aspect-[32/9] overflow-hidden [clip-path:polygon(4%_0,100%_0,96%_100%,0_100%)] after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(90deg,rgba(11,11,12,.55),transparent_30%,transparent_70%,rgba(11,11,12,.55))] max-[900px]:aspect-[21/9] [&>img]:h-full [&>img]:w-full [&>img]:object-cover opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`} data-rv aria-hidden="true">
-      <Image fill sizes="(max-width: 900px) 92vw, 90vw" src="/assets/img/home/studio-band.webp" alt="" />
+      <Image quality={90} fill sizes="(max-width: 900px) 92vw, 90vw" src="/assets/img/home/studio-band.webp" alt="" />
       <span className="absolute start-0 top-0 z-[1] h-full w-[18%] [background:linear-gradient(115deg,var(--color-red)_0_22%,transparent_22.4%)]">
       </span>
       <span className="absolute end-0 top-0 z-[1] h-full w-[18%] [background:linear-gradient(115deg,transparent_77.6%,var(--color-red)_78%)]">
       </span>
     </figure>
@@ -856,11 +856,11 @@ export default function HomeMain({ lang }) {
     </div>
   </div>
 </section>
 <section className={`relative py-[clamp(88px,12vw,168px)] overflow-hidden relative overflow-hidden border-t border-line`} id="expertise">
   <figure className="absolute end-0 top-0 z-0 m-0 aspect-[21/9] w-[min(54%,820px)] [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)] [mask-image:linear-gradient(to_left,#000_55%,transparent)] [-webkit-mask-image:linear-gradient(to_left,#000_55%,transparent)] rtl:[clip-path:polygon(0_0,82%_0,100%_100%,0_100%)] rtl:[mask-image:linear-gradient(to_right,#000_55%,transparent)] rtl:[-webkit-mask-image:linear-gradient(to_right,#000_55%,transparent)] max-[900px]:relative max-[900px]:mt-[calc(-1*var(--sec))] max-[900px]:-mb-[10%] max-[900px]:w-full max-[900px]:[clip-path:none] max-[900px]:[mask-image:linear-gradient(to_bottom,#000_60%,transparent)] max-[900px]:[-webkit-mask-image:linear-gradient(to_bottom,#000_60%,transparent)] after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(0deg,var(--color-ink)_0%,transparent_45%)] [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>img]:opacity-90" aria-hidden="true">
-    <Image fill sizes="(max-width: 900px) 100vw, 54vw" className="rtl:[transform:scaleX(-1)]" src="/assets/img/home/why-photo.webp" alt="" />
+    <Image quality={90} fill sizes="(max-width: 900px) 100vw, 54vw" className="rtl:[transform:scaleX(-1)]" src="/assets/img/home/why-photo.webp" alt="" />
   </figure>
   <div className={`mx-auto w-[min(1320px,100%-2*clamp(16px,4vw,56px))] relative z-[1]`}>
     <div className={`flex items-center gap-[14px] text-red-tx before:h-0.5 before:w-[34px] before:shrink-0 before:bg-red before:content-[""] font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none mb-7`} data-rv>
       <span data-l="en">
         05 ΓÇö Expertise
@@ -1263,11 +1263,11 @@ export default function HomeMain({ lang }) {
       </div>
     </div>
   </div>
 </section>
 <section className="relative isolate flex min-h-[min(92vh,860px)] items-center overflow-hidden border-t border-line bg-[#0a0204]" id="contact">
-  <Image fill sizes="100vw" className="absolute inset-0 -z-[3] h-full w-full object-cover object-[right_center] rtl:scale-x-[-1]" src="/assets/img/home/crew-red.webp" alt="" />
+  <Image quality={90} fill sizes="100vw" className="absolute inset-0 -z-[3] h-full w-full object-cover object-[right_center] rtl:scale-x-[-1]" src="/assets/img/home/crew-red.webp" alt="" />
   <div className="absolute inset-0 -z-[2] [background:linear-gradient(90deg,rgba(8,1,3,.95)_0%,rgba(8,1,3,.82)_38%,rgba(8,1,3,.25)_70%,rgba(8,1,3,.15))] rtl:scale-x-[-1] max-[900px]:scale-x-100! max-[900px]:[background:linear-gradient(180deg,rgba(8,1,3,.55),rgba(8,1,3,.9)_60%)]" aria-hidden="true">
   </div>
   <div className="absolute inset-0 -z-[2] animate-haze-slow rtl:scale-x-[-1] [background:radial-gradient(45%_55%_at_80%_35%,rgba(196,16,29,.35),transparent_70%),radial-gradient(60%_50%_at_70%_100%,rgba(155,10,17,.35),transparent_70%)]" aria-hidden="true">
   </div>
   <div className="absolute start-0 top-1/2 -z-[1] aspect-square w-[min(78vh,720px)] animate-focus [transform:translate(-58%,-50%)] rtl:animate-focus-r rtl:[transform:translate(58%,-50%)] max-[900px]:opacity-[.45]" aria-hidden="true">

## components/pages/About.jsx

diff --git a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task1-before/components/pages/About.jsx b/components/pages/About.jsx
index c1df585..3cabba0 100644
--- a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task1-before/components/pages/About.jsx
+++ b/components/pages/About.jsx
@@ -3,11 +3,11 @@ import Image from 'next/image';
 export default function AboutMain({ lang }) {
   return (
     <>
       <main id="top">
 <section className={`relative py-[clamp(88px,12vw,168px)] overflow-hidden flex min-h-[min(78vh,720px)] items-end isolate`}>
-  <Image fill priority sizes="100vw" className="-z-[2] object-cover object-[right_center] rtl:[transform:scaleX(-1)]" src="/assets/img/home/hero-poster.webp" alt="" />
+  <Image quality={90} fill priority sizes="100vw" className="-z-[2] object-cover object-[right_center] rtl:[transform:scaleX(-1)]" src="/assets/img/home/hero-poster.webp" alt="" />
   <div className="absolute inset-0 -z-[1] [background:linear-gradient(180deg,rgba(8,1,3,.55),transparent_30%),linear-gradient(90deg,rgba(8,1,3,.95),rgba(8,1,3,.75)_45%,rgba(8,1,3,.2)),linear-gradient(0deg,var(--color-ink),transparent_40%)] rtl:[transform:scaleX(-1)]" aria-hidden="true">
   </div>
   <div className="mx-auto w-[min(1320px,100%-2*clamp(16px,4vw,56px))]">
     <div className={`flex items-center gap-[14px] text-red-tx before:h-0.5 before:w-[34px] before:shrink-0 before:bg-red before:content-[""] font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none mb-7`} data-rv data-in>
       <span data-l="en">
@@ -94,11 +94,11 @@ export default function AboutMain({ lang }) {
           </p>
         </div>
       </div>
       <div className={`sticky top-[110px] max-[900px]:relative max-[900px]:top-0 max-[900px]:order-[-1] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[160ms]`} data-rv>
         <div className="reel-frame is-drive group relative aspect-[16/9] cursor-pointer overflow-hidden bg-black [&>iframe]:absolute [&>iframe]:inset-0 [&>iframe]:h-full [&>iframe]:w-full [&>iframe]:border-0 after:pointer-events-none after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(180deg,rgba(0,0,0,0)_50%,rgba(0,0,0,.65))] [.playing&]:after:opacity-0 max-[900px]:aspect-[5/4]" role="button" tabIndex="0" aria-label="Play the showreel" data-embed="https://drive.google.com/file/d/1DTrPXx-_U_aVDeWHiOchvrIFyH_ulm0p/preview">
-          <Image fill sizes="(max-width: 900px) 100vw, 45vw" className="object-cover transition-transform duration-[1400ms] ease-home" src="/assets/img/home/reel-collage.webp" alt="" />
+          <Image quality={90} fill sizes="(max-width: 900px) 100vw, 45vw" className="object-cover transition-transform duration-[1400ms] ease-home" src="/assets/img/home/reel-collage.webp" alt="" />
           <span className="absolute start-0 top-0 z-[2] h-1 w-16 bg-red">
           </span>
           <span className="absolute start-0 top-0 z-[2] h-16 w-1 bg-red">
           </span>
           <span className="absolute inset-0 z-[2] m-auto grid aspect-square w-[clamp(72px,9vw,108px)] place-items-center [.playing_&]:hidden" aria-hidden="true">
@@ -131,11 +131,11 @@ export default function AboutMain({ lang }) {
     </div>
   </div>
 </section>
 <section className={`relative py-[clamp(88px,12vw,168px)] overflow-hidden border-t border-line`} id="what">
   <figure className="absolute inset-e-0 top-0 z-0 m-0 aspect-21/9 w-[min(54%,820px)] [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)] mask-[linear-gradient(to_left,#000_55%,transparent)] [-webkit-mask-image:linear-gradient(to_left,#000_55%,transparent)] after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(0deg,var(--color-ink)_0%,transparent_45%)] rtl:[clip-path:polygon(0_0,82%_0,100%_100%,0_100%)] rtl:[mask-image:linear-gradient(to_right,#000_55%,transparent)] rtl:[-webkit-mask-image:linear-gradient(to_right,#000_55%,transparent)] max-[900px]:relative max-[90∩╝Épx]:mt-[calc(-1*var(--sec))] max-[9∩╝É∩╝Épx]:mb-[-1∩╝É%] max-[9∩╝É∩╝Épx]:w-full max-[9∩╝É∩╝Épx]:[clip-path:none]! max-[9∩╝É∩╝Épx]:[mask-image:linear-gradient(to_bottom,#ΓéÇΓéÇΓéÇ_6ΓéÇ%,transparent)]! max-[9∩╝É∩╝Épx]:[-webkit-mask-image:linear-gradient(to_bottom,#ΓéÇΓéÇΓéÇ_6ΓéÇ%,transparent)]!" aria-hidden="true">
-    <Image fill sizes="(max-width: 9∩╝É∩╝Épx) 1∩╝É∩╝Évw, 5∩╝övw" className="object-cover opacity-9∩╝É" src="/assets/img/home/studio-band.webp" alt="" />
+    <Image quality={90} fill sizes="(max-width: 9∩╝É∩╝Épx) 1∩╝É∩╝Évw, 5∩╝övw" className="object-cover opacity-9∩╝É" src="/assets/img/home/studio-band.webp" alt="" />
   </figure>
   <div className={`mx-auto w-[min(1320px,100%-2*clamp(16px,4vw,56px))] relative z-1`}>
     <div className={`flex items-center gap-[14px] text-red-tx before:h-0.5 before:w-[34px] before:shrink-0 before:bg-red before:content-[""] font-display text-[.72rem] font-semibold uppercase tracking-[.24em] [font-stretch:112%] rtl:font-ar rtl:normal-case rtl:tracking-normal rtl:text-[.88rem] rtl:[font-stretch:normal] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none mb-7`} data-rv>
       <span data-l="en">
         02 ΓÇö What We Do
@@ -165,11 +165,11 @@ export default function AboutMain({ lang }) {
       </h2>
     </div>
     <div className="mt-[clamp(48px,6vw,80px)] grid grid-cols-3 gap-[clamp(20px,2.4vw,36px)] max-[1100px]:grid-cols-2 max-[620px]:grid-cols-1">
       <a className={`group relative flex flex-col gap-3 border-b border-line pb-7 after:absolute after:start-0 after:-bottom-px after:h-0.5 after:w-0 after:bg-red after:transition-[width] after:duration-[600ms] after:ease-home after:content-[''] hover:after:w-full opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none`} href={`/${lang}/work#band-full`} data-rv>
         <figure className="relative m-0 mb-2.5 aspect-[16/10] overflow-hidden bg-ink-3 [clip-path:polygon(0_0,100%_0,100%_86%,88%_100%,0_100%)]">
-          <Image fill sizes="(max-width: 1100px) 50vw, 33vw" className="object-cover transition-transform duration-[1200ms] ease-home group-hover:scale-[1.04]" src="/assets/img/div/01-full.webp" alt="" />
+          <Image quality={90} fill sizes="(max-width: 1100px) 50vw, 33vw" className="object-cover transition-transform duration-[1200ms] ease-home group-hover:scale-[1.04]" src="/assets/img/div/01-full.webp" alt="" />
         </figure>
         <span className="font-[Archivo,system-ui,sans-serif] text-[.9rem] font-bold tracking-[.12em] text-red [font-stretch:125%]">
           01
         </span>
         <h3 className="font-display text-[clamp(1.15rem,1.6vw,1.4rem)] font-bold leading-[1.25] [font-stretch:112%] rtl:font-ar rtl:text-[clamp(1.25rem,1.8vw,1.5rem)] rtl:leading-[1.5] rtl:[font-stretch:normal]">
@@ -210,11 +210,11 @@ export default function AboutMain({ lang }) {
           </i>
         </span>
       </a>
       <a className={`group relative flex flex-col gap-3 border-b border-line pb-7 after:absolute after:start-0 after:-bottom-px after:h-0.5 after:w-0 after:bg-red after:transition-[width] after:duration-[600ms] after:ease-home after:content-[''] hover:after:w-full opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[80ms]`} href={`/${lang}/work#band-post`} data-rv>
         <figure className="relative m-0 mb-2.5 aspect-[16/10] overflow-hidden bg-ink-3 [clip-path:polygon(0_0,100%_0,100%_86%,88%_100%,0_100%)]">
-          <Image fill sizes="(max-width: 1100px) 50vw, 33vw" className="object-cover transition-transform duration-[1200ms] ease-home group-hover:scale-[1.04]" src="/assets/img/div/02-post.webp" alt="" />
+          <Image quality={90} fill sizes="(max-width: 1100px) 50vw, 33vw" className="object-cover transition-transform duration-[1200ms] ease-home group-hover:scale-[1.04]" src="/assets/img/div/02-post.webp" alt="" />
         </figure>
         <span className="font-[Archivo,system-ui,sans-serif] text-[.9rem] font-bold tracking-[.12em] text-red [font-stretch:125%]">
           02
         </span>
         <h3 className="font-display text-[clamp(1.15rem,1.6vw,1.4rem)] font-bold leading-[1.25] [font-stretch:112%] rtl:font-ar rtl:text-[clamp(1.25rem,1.8vw,1.5rem)] rtl:leading-[1.5] rtl:[font-stretch:normal]">
@@ -255,11 +255,11 @@ export default function AboutMain({ lang }) {
           </i>
         </span>
       </a>
       <a className={`group relative flex flex-col gap-3 border-b border-line pb-7 after:absolute after:start-0 after:-bottom-px after:h-0.5 after:w-0 after:bg-red after:transition-[width] after:duration-[600ms] after:ease-home after:content-[''] hover:after:w-full opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[160ms]`} href={`/${lang}/work#band-support`} data-rv>
         <figure className="relative m-0 mb-2.5 aspect-16/10 overflow-hidden bg-ink-3 [clip-path:polygon(0_0,100%_0,100%_86%,88%_100%,0_100%)]">
-          <Image fill sizes="(max-width: 1100px) 50vw, 33vw" className="object-cover transition-transform duration-[1200ms] ease-home group-hover:scale-[1.04]" src="/assets/img/div/01-full.webp" alt="" />
+          <Image quality={90} fill sizes="(max-width: 1100px) 50vw, 33vw" className="object-cover transition-transform duration-[1200ms] ease-home group-hover:scale-[1.04]" src="/assets/img/div/01-full.webp" alt="" />
         </figure>
         <span className="font-[Archivo,system-ui,sans-serif] text-[.9rem] font-bold tracking-[.12em] text-red [font-stretch:125%]">
           03
         </span>
         <h3 className="font-display text-[clamp(1.15rem,1.6vw,1.4rem)] font-bold leading-[1.25] [font-stretch:112%] rtl:font-ar rtl:text-[clamp(1.25rem,1.8vw,1.5rem)] rtl:leading-[1.5] rtl:[font-stretch:normal]">
@@ -368,11 +368,11 @@ export default function AboutMain({ lang }) {
             <path d="M4 12h15M13 6l6 6-6 6" />
           </svg>
         </a>
       </div>
       <figure className={`relative m-0 aspect-[4/5] overflow-hidden max-[900px]:order-[-1] max-[900px]:max-w-[520px] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none delay-[80ms]`} data-rv>
-        <Image fill sizes="(max-width: 900px) 92vw, 42vw" className="object-cover" src="/assets/img/ceo-portrait.webp" alt="Omar Ahmed Khodier, founder of Spirit Media Production" />
+        <Image quality={90} fill sizes="(max-width: 900px) 92vw, 42vw" className="object-cover" src="/assets/img/ceo-portrait.webp" alt="Omar Ahmed Khodier, founder of Spirit Media Production" />
       </figure>
     </div>
   </div>
 </section>
 <section className={`relative py-[clamp(88px,12vw,168px)] overflow-hidden border-t border-line`} id="partners">
@@ -472,11 +472,11 @@ export default function AboutMain({ lang }) {
       </div>
     </div>
   </div>
 </section>
 <section className="relative isolate flex min-h-[min(92vh,860px)] items-center overflow-hidden border-t border-line bg-[#0a0204]" id="cta">
-  <Image fill sizes="100vw" className="-z-[3] object-cover object-[right_center] rtl:[transform:scaleX(-1)]" src="/assets/img/home/crew-red.webp" alt="" />
+  <Image quality={90} fill sizes="100vw" className="-z-[3] object-cover object-[right_center] rtl:[transform:scaleX(-1)]" src="/assets/img/home/crew-red.webp" alt="" />
   <div className="absolute inset-0 -z-[2] [background:linear-gradient(90deg,rgba(8,1,3,.95)_0%,rgba(8,1,3,.82)_38%,rgba(8,1,3,.25)_70%,rgba(8,1,3,.15))] rtl:[transform:scaleX(-1)] max-[900px]:[background:linear-gradient(180deg,rgba(8,1,3,.55),rgba(8,1,3,.9)_60%)] max-[900px]:[transform:none]!" aria-hidden="true">
   </div>
   <div className="absolute inset-0 -z-[2] animate-haze-slow [background:radial-gradient(45%_55%_at_80%_35%,rgba(196,16,29,.35),transparent_70%),radial-gradient(60%_50%_at_70%_100%,rgba(155,10,17,.35),transparent_70%)] rtl:[transform:scaleX(-1)]" aria-hidden="true">
   </div>
   <div className="absolute start-0 top-1/2 -z-[1] aspect-square w-[min(78vh,720px)] animate-focus [transform:translate(-58%,-50%)] rtl:[transform:translate(58%,-50%)] rtl:animate-focus-r max-[900px]:opacity-[.45]" aria-hidden="true">

## components/pages/Ceo.jsx

diff --git a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task1-before/components/pages/Ceo.jsx b/components/pages/Ceo.jsx
index e8509db..d7a0d2a 100644
--- a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task1-before/components/pages/Ceo.jsx
+++ b/components/pages/Ceo.jsx
@@ -73,10 +73,11 @@ export default function CeoMain({ lang }) {
                 className={`relative m-0 aspect-[4/5] overflow-hidden [clip-path:polygon(0_0,100%_0,100%_90%,86%_100%,0_100%)] rtl:[clip-path:polygon(0_0,100%_0,100%_100%,14%_100%,0_90%)] max-[900px]:order-[-1] max-[900px]:max-w-[520px] opacity-0 translate-y-7 transition-[opacity,transform] duration-1000 ease-home data-[in]:translate-y-0 data-[in]:opacity-100 delay-[160ms]`}
                 data-rv
                 data-in
               >
                 <Image
+                  quality={90}
                   fill
                   priority
                   sizes="(max-width: 900px) 92vw, 42vw"
                   src="/assets/img/ceo-portrait.webp"
                   alt="Omar Ahmed Khodier, founder of Spirit Media Production"

## components/pages/Contact.jsx

diff --git a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task1-before/components/pages/Contact.jsx b/components/pages/Contact.jsx
index 8f2bf89..6bf9298 100644
--- a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task1-before/components/pages/Contact.jsx
+++ b/components/pages/Contact.jsx
@@ -5,10 +5,11 @@ export default function ContactMain() {
   return (
     <>
       <main id="top">
         <section className="relative isolate flex min-h-[min(78vh,720px)] items-end overflow-hidden pb-[calc(var(--sec)+96px)] pt-[calc(var(--sec)+60px)]">
           <Image
+            quality={90}
             fill
             priority
             sizes="100vw"
             className="-z-[2] object-cover object-right rtl:scale-x-[-1]"
             src="/assets/img/home/crew-red.webp"

## components/pages/Expertise.jsx

diff --git a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task1-before/components/pages/Expertise.jsx b/components/pages/Expertise.jsx
index 30faef7..1b8e46f 100644
--- a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task1-before/components/pages/Expertise.jsx
+++ b/components/pages/Expertise.jsx
@@ -4,10 +4,11 @@ export default function ExpertiseMain({ lang }) {
   return (
     <>
       <main id="top">
         <section className="relative isolate flex min-h-[min(78vh,720px)] items-end overflow-hidden pb-[var(--sec)] pt-[calc(var(--sec)+60px)]">
           <Image
+            quality={90}
             fill
             priority
             sizes="100vw"
             className="-z-[2] object-cover object-right rtl:scale-x-[-1]"
             src="/assets/img/home/studio-band.webp"
@@ -223,10 +224,11 @@ export default function ExpertiseMain({ lang }) {
         <section
           className="relative isolate flex min-h-[min(92vh,860px)] items-center overflow-hidden border-t border-line bg-[#0a0204]"
           id="cta"
         >
           <Image
+            quality={90}
             fill
             sizes="100vw"
             className="-z-[3] object-cover object-right rtl:scale-x-[-1]"
             src="/assets/img/home/crew-red.webp"
             alt=""

## components/pages/Work.jsx

diff --git a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task1-before/components/pages/Work.jsx b/components/pages/Work.jsx
index 7f22ef1..f41d3a7 100644
--- a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task1-before/components/pages/Work.jsx
+++ b/components/pages/Work.jsx
@@ -17,10 +17,11 @@ const Band = memo(function Band({ division, items, lang, first }) {
   return (
     <section className={`mt-[clamp(44px,7vw,110px)] ${first ? 'mt-0!' : ''}`} id={`band-${division.id}`}>
       <figure className="relative m-0 flex aspect-[2.2/1] min-h-[clamp(420px,52vh,660px)] w-full max-w-full overflow-hidden bg-ink-2 max-[760px]:aspect-[3/4] max-[760px]:min-h-0">
         {division.image ? (
           <Image
+            quality={90}
             fill
             priority={first}
             sizes="100vw"
             className="object-cover rtl:scale-x-[-1] max-[760px]:object-[76%_50%]"
             src={mp(division.image)}

## components/pages/WorkPanel.jsx

diff --git a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task1-before/components/pages/WorkPanel.jsx b/components/pages/WorkPanel.jsx
index 8593261..71dee22 100644
--- a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task1-before/components/pages/WorkPanel.jsx
+++ b/components/pages/WorkPanel.jsx
@@ -67,10 +67,11 @@ function Arrow() {
 /* Card thumbnail: the picked still, or the branded plate when the
    project has no image for that slot. */
 function ThumbImage({ src }) {
   return src ? (
     <Image
+      quality={90}
       fill
       sizes="(max-width: 900px) 46vw, 22vw"
       className="object-cover transition-transform duration-[1.2s] ease-e group-hover:scale-[1.04]"
       src={mp(src)}
       alt=""
@@ -81,11 +82,11 @@ function ThumbImage({ src }) {
     </span>
   );
 }
 
 function PlainImage({ src }) {
-  return <Image fill sizes="(max-width: 900px) 46vw, 22vw" className="object-cover" src={mp(src)} alt="" />;
+  return <Image quality={90} fill sizes="(max-width: 900px) 46vw, 22vw" className="object-cover" src={mp(src)} alt="" />;
 }
 
 /* One card in the row under a panel: thumbnail + labelled caption. */
 function CardLink({ label, to, tall, sq, children }) {
   return (
@@ -127,10 +128,11 @@ function StillsCard({ p, g, used, tall, sq, href, lang }) {
     >
       <span className={`relative block ${tall ? 'aspect-[9/16]' : sq ? 'aspect-square' : 'aspect-video'} overflow-hidden bg-ink-2 grid ${gridCols} ${gridRows} gap-[3px] p-0`}>
         {st.map((s, index) => (
           <span key={s + index} className={`relative block h-full overflow-hidden ${n === 2 && index === 0 ? 'row-span-2' : ''}`}>
             <Image
+              quality={90}
               fill
               sizes="(max-width: 900px) 46vw, 22vw"
               className={`object-cover ${sq ? 'bg-black object-contain' : ''}`}
               src={mp(s)}
               alt=""
@@ -209,10 +211,11 @@ function panelCards({ p, lang, href, hero, g, tall, sq, pick, used }) {
     const n = (p.soundtrack.tracks || []).length;
     cards.push(
       <CardLink key="ost" label={txt(actionLabels.soundtrack, lang)} to={href + '#score'} tall={tall} sq={sq}>
         {(p.soundtrack.card || p.soundtrack.cover) && (
           <Image
+            quality={90}
             fill
             sizes="(max-width: 900px) 46vw, 22vw"
             className="object-cover brightness-[.62]"
             src={mp(p.soundtrack.card || p.soundtrack.cover)}
             alt=""
@@ -246,10 +249,11 @@ function PanelPoster({ poster, href, title, lang }) {
       href={mp(poster)}
       data-lb=""
       aria-label={`${title} ΓÇö ${txt(actionLabels.poster, lang)}`}
     >
       <Image
+        quality={90}
         width={600}
         height={850}
         sizes="(max-width: 900px) 42vw, 27vw"
         className="block h-auto max-h-[min(78vh,720px)] w-full object-contain transition-transform duration-[1.2s] ease-e group-hover/poster:scale-[1.03]"
         src={mp(poster)}
@@ -313,10 +317,11 @@ function PanelHero({ href, hero, tall, sq, plainFrame }) {
       aria-hidden="true"
     >
       <span className={`group/hero relative block overflow-hidden bg-red p-[2px] [direction:ltr] ${tall ? 'aspect-[9/16] w-[min(100%,calc(min(78vh,640px)*9/16))] mx-auto' : sq ? 'aspect-square' : 'aspect-video'}${plainFrame ? '' : ` ${tall ? '[clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]' : sq ? '[clip-path:polygon(9%_0,100%_0,100%_100%,0_100%)]' : '[clip-path:polygon(7%_0,100%_0,100%_100%,0_100%)]'}`}`}>
         {hero ? (
           <Image
+            quality={90}
             fill
             sizes="(max-width: 900px) 92vw, 46vw"
             className="object-cover transition-transform duration-[1.4s] ease-e group-hover/hero:scale-[1.03]"
             src={mp(hero)}
             alt=""

## components/pages/ProjectDetails.jsx

diff --git a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task1-before/components/pages/ProjectDetails.jsx b/components/pages/ProjectDetails.jsx
index 0555ca3..d7e33b2 100644
--- a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task1-before/components/pages/ProjectDetails.jsx
+++ b/components/pages/ProjectDetails.jsx
@@ -59,10 +59,11 @@ function ProjectCover({ project, title, lang }) {
   }
 
   const isPoster = !!poster && image === poster;
   return (
     <Image
+      quality={90}
       fill
       priority
       sizes="100vw"
       className={`-z-[2] object-cover animate-hero-enter ${
         isPoster ? 'object-[center_68%]' : 'object-[center_42%]'
@@ -179,11 +180,11 @@ function ProjectPlayer({ embed, title, image, ratio, id, frameClassName = '', la
       tabIndex="0"
       data-embed={embed}
       data-embed-title={title}
       aria-label={label}
     >
-      {cover ? <Image fill sizes="(max-width: 900px) 92vw, 75vw" className="h-full w-full object-cover transition-[transform,filter] duration-[1.6s,1s] motion-safe:group-hover/reel:scale-[1.035]" src={cover} alt="" /> : <ProjectPlate year={year} />}
+      {cover ? <Image quality={90} fill sizes="(max-width: 900px) 92vw, 75vw" className="h-full w-full object-cover transition-[transform,filter] duration-[1.6s,1s] motion-safe:group-hover/reel:scale-[1.035]" src={cover} alt="" /> : <ProjectPlate year={year} />}
       <span className={`absolute start-1/2 top-1/2 z-[3] grid aspect-square w-[clamp(72px,8.5vw,116px)] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[rgba(244,241,234,.42)] text-paper after:absolute after:-inset-px after:rounded-full after:border after:border-[rgba(244,241,234,.28)] after:content-[""] after:animate-ring transition-[border-color,background] duration-[.6s] ease-e2 rtl:translate-x-1/2 group-hover/reel:border-paper group-hover/reel:bg-[rgba(244,241,234,.08)] [.playing_&]:hidden`} aria-hidden="true">
         <svg viewBox="0 0 24 24" className="w-[22%] h-[22%] fill-current ms-[14%] rtl:scale-x-[-1] rtl:ms-0 rtl:me-[14%]"><path d="M8 5v14l11-7z" /></svg>
       </span>
     </div>
   );
@@ -248,11 +249,11 @@ function ProjectSoundtrack({ soundtrack, project, lang }) {
     <div id="score">
       <h2 className={`block font-display text-[.69rem] font-semibold uppercase tracking-[.24em] text-t-46 [font-stretch:112%] rtl:font-ar rtl:text-[.78rem] rtl:font-semibold rtl:tracking-normal rtl:[font-stretch:normal] rtl:normal-case mb-[1.1em] text-gold`}><LocalizedText en="Soundtrack" ar="╪º┘ä┘à┘ê╪│┘è┘é┘ë ╪º┘ä╪¬╪╡┘ê┘è╪▒┘è╪⌐" /></h2>
       <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-[clamp(16px,2.4vw,28px)] max-[520px]:grid-cols-1" data-ost>
         {cover && (
           <figure className="m-0 w-[clamp(118px,15vw,172px)] bg-ink-3">
-            <Image width={512} height={724} sizes="172px" className="block h-auto w-full" src={cover} alt="" />
+            <Image quality={90} width={512} height={724} sizes="172px" className="block h-auto w-full" src={cover} alt="" />
           </figure>
         )}
         <div>
           {composer && (
             <p className="mb-[.9em] mt-0 font-ui text-[.88rem] text-t-70 rtl:font-ar">
@@ -325,11 +326,11 @@ function ProjectPoster({ project, lang }) {
   const title = localized(project.title, lang);
   return (
     <div>
       <h2 className={`block font-display text-[.69rem] font-semibold uppercase tracking-[.24em] text-t-46 [font-stretch:112%] rtl:font-ar rtl:text-[.78rem] rtl:font-semibold rtl:tracking-normal rtl:[font-stretch:normal] rtl:normal-case mb-[1.1em] text-gold`}><LocalizedText en="Poster" ar="╪º┘ä╪¿┘ê╪│╪¬╪▒" /></h2>
       <a className="group relative block max-w-[300px]" href={poster} data-lb="project-poster" aria-label={lang === 'ar' ? `╪╣╪▒╪╢ ╪¿┘ê╪│╪¬╪▒ ${title}` : `View poster for ${title}`}>
-        <Image width={600} height={850} sizes="300px" className="block h-auto w-full bg-ink-3 transition-opacity duration-500 ease-e2 group-hover:opacity-[.82]" src={poster} alt={title} />
+        <Image quality={90} width={600} height={850} sizes="300px" className="block h-auto w-full bg-ink-3 transition-opacity duration-500 ease-e2 group-hover:opacity-[.82]" src={poster} alt={title} />
         <span className={`group relative isolate inline-flex items-center gap-[.85em] overflow-hidden border-[1.5px] border-red px-[1.7em] py-[1em] font-display text-[.76rem] font-semibold uppercase tracking-[.2em] text-paper [font-stretch:112%] transition-colors duration-400 rtl:font-ar rtl:tracking-normal after:absolute after:inset-0 after:-z-10 after:origin-left after:scale-x-0 after:bg-red after:content-[''] after:transition-transform after:duration-500 after:ease-e hover:after:scale-x-100 rtl:after:origin-right border-red text-paper mt-[.9em]`}><LocalizedText en="View Poster" ar="╪╣╪▒╪╢ ╪º┘ä╪¿┘ê╪│╪¬╪▒" /></span>
       </a>
     </div>
   );
 }
@@ -356,11 +357,11 @@ function EpisodePlayer({ id, embed, poster, title, lang, aspectClass }) {
       tabIndex="0"
       data-embed={embed}
       data-embed-title={title}
       aria-label={lang === 'ar' ? `╪¬╪┤╪║┘è┘ä ${title}` : `Play ${title}`}
     >
-      <Image fill sizes="(max-width: 620px) 92vw, 320px" className="bg-ink-3 object-cover" src={poster} alt="" />
+      <Image quality={90} fill sizes="(max-width: 620px) 92vw, 320px" className="bg-ink-3 object-cover" src={poster} alt="" />
       <span className={`absolute start-1/2 top-1/2 z-[3] grid aspect-square w-[clamp(72px,8.5vw,116px)] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[rgba(244,241,234,.42)] text-paper after:absolute after:-inset-px after:rounded-full after:border after:border-[rgba(244,241,234,.28)] after:content-[""] after:animate-ring transition-[border-color,background] duration-[.6s] ease-e2 rtl:translate-x-1/2 group-hover/reel:border-paper group-hover/reel:bg-[rgba(244,241,234,.08)] [.playing_&]:hidden`} aria-hidden="true">
         <svg viewBox="0 0 24 24" className="w-[22%] h-[22%] fill-current ms-[14%] rtl:scale-x-[-1] rtl:ms-0 rtl:me-[14%]"><path d="M8 5v14l11-7z" /></svg>
       </span>
     </div>
   );
@@ -377,11 +378,11 @@ function EpisodeCard({ episode, index, lang }) {
     <article className="flex flex-col gap-[.9em]">
       {poster && primary ? (
         <EpisodePlayer id={`episode-${index}`} embed={primary} poster={poster} title={title} lang={lang} aspectClass="aspect-[3/4]" />
       ) : poster ? (
         <span className="relative block aspect-[3/4] overflow-hidden bg-ink-3">
-          <Image fill sizes="(max-width: 620px) 92vw, 320px" className="bg-ink-3 object-contain" src={poster} alt="" />
+          <Image quality={90} fill sizes="(max-width: 620px) 92vw, 320px" className="bg-ink-3 object-contain" src={poster} alt="" />
         </span>
       ) : null}
       <div className="flex flex-col gap-[.5em]">
         <span className="font-ui text-[.74rem] tracking-[.16em] text-gold rtl:font-ar rtl:tracking-normal">{String(index + 1).padStart(2, '0')}</span>
         <h3 className="m-0 font-display text-[clamp(1.05rem,1.5vw,1.3rem)] leading-[1.2] text-paper rtl:font-ar rtl:leading-[1.45]">{title}</h3>
@@ -447,10 +448,11 @@ function GalleryItem({ image, title, index, lang }) {
       href={src}
       data-lb="project-stills"
       aria-label={label}
     >
       <Image
+        quality={90}
         fill
         sizes="(max-width: 700px) 50vw, 40vw"
         className="object-cover [transition:transform_1s_var(--ease-e),opacity_.5s_var(--ease-e2)] group-hover:scale-[1.035] group-hover:opacity-[.86]"
         src={src}
         alt=""


===== task-2-review-package.md =====

BASE: snapshot snapshots/task2-before (no commits per ruling)
HEAD: working tree after Task 2


## components/SiteBehavior.jsx

diff --git a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task2-before/components/SiteBehavior.jsx b/components/SiteBehavior.jsx
index 8aa63d2..854e66b 100644
--- a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task2-before/components/SiteBehavior.jsx
+++ b/components/SiteBehavior.jsx
@@ -129,21 +129,23 @@ export default function SiteBehavior({ scope = 'home' }) {
        play button. YouTube / Vimeo keep a click-to-inject facade. */
     document.querySelectorAll('.reel-frame[data-embed]').forEach((frame) => {
       const src = frame.dataset.embed;
       const drive = /drive\.google\.com/.test(src);
       let iframe = null;
       if (drive) frame.classList.add('is-drive');
 
       const make = (auto) => {
         if (iframe) return iframe;
         let url = src;
-        if (auto && !drive) url += (url.indexOf('?') < 0 ? '?' : '&') + 'autoplay=1&playsinline=1&rel=0';
+        if (auto && !drive) {
+          url += (url.indexOf('?') < 0 ? '?' : '&') + 'autoplay=1&playsinline=1&rel=0' + (/youtube(-nocookie)?\.com\/embed\//.test(src) ? '&vq=hd1080' : '');
+        }
         iframe = document.createElement('iframe');
         iframe.src = url;
         iframe.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture';
         iframe.allowFullscreen = true;
         iframe.title = frame.dataset.embedTitle || 'Spirit Media Production ΓÇö Showreel';
         /* The facade recipes carry no iframe sizing, so stretch the player
            over the whole frame here ΓÇö otherwise it renders at the default
            300x150 box in the corner of the poster. */
         iframe.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0';
         iframe.setAttribute('loading', 'eager');


===== task-3-review-package.md =====

BASE: snapshot snapshots/task3-before (no commits per ruling)
HEAD: working tree after Task 3
NOTE: binary asset public/media/hero-studio-hq.mp4 created (5047321 bytes, h264 1280x720 CRF17 faststart per implementer probe; cannot appear in text diff).


## components/pages/Home.jsx

diff --git a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task3-before/components/pages/Home.jsx b/components/pages/Home.jsx
index 633698d..ae99995 100644
--- a/.superpowers/sdd/2026-12-15-image-video-quality/snapshots/task3-before/components/pages/Home.jsx
+++ b/components/pages/Home.jsx
@@ -1,25 +1,27 @@
 import Image from 'next/image';
 
 export default function HomeMain({ lang }) {
   return (
     <>
       <main id="top">
 <section className="relative isolate grid min-h-svh place-items-center overflow-hidden bg-[#070708]">
   <div className="absolute inset-0 -z-[2]" aria-hidden="true">
     {/* Looping hero film (studio clip supplied via Google Drive
-        1YqEbphd7gJ-gIq_Ss1YCI44XcF9I4vo4, hosted locally as hero-studio.mp4);
-        poster is a frame from the same clip so there is no visual jump when
-        playback starts. SiteBehavior holds it still for reduced-motion users. */}
+        1YqEbphd7gJ-gIq_Ss1YCI44XcF9I4vo4; source master is 720p (Kling clip),
+        re-encoded at high bitrate as hero-studio-hq.mp4 ΓÇö no 1080p source
+        exists on Drive); poster is a frame from the same clip so there is
+        no visual jump when playback starts. SiteBehavior holds it still
+        for reduced-motion users. */}
     <video
       className="hero-bg-video h-full w-full bg-[#070708] object-cover"
-      src="/media/hero-studio.mp4"
+      src="/media/hero-studio-hq.mp4"
       poster="/assets/img/home/hero-studio-poster.webp"
       autoPlay
       muted
       loop
       playsInline
       preload="auto"
     />
   </div>
   <div className="pointer-events-none absolute inset-0 -z-[1] [background:linear-gradient(90deg,rgba(7,7,8,.55),rgba(7,7,8,.25)_55%,rgba(7,7,8,.35)),linear-gradient(180deg,rgba(7,7,8,.45),transparent_30%,transparent_70%,rgba(7,7,8,.85))]" aria-hidden="true">
   </div>
