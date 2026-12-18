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
