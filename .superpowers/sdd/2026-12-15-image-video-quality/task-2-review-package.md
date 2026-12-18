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
