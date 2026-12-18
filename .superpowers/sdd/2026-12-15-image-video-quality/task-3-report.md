# Task 3 report: Hero film HQ re-encode + build verification

Status: DONE_WITH_CONCERNS (scan_assets did not reach the brief's expected `missing: 0` — see Concerns; the 68 missing refs are all pre-existing, in a file this task was forbidden to touch).

## Step 1 — Master probe (verified myself)

Command:
```
ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,width,height,r_frame_rate,bit_rate,duration -show_entries format=duration,size,bit_rate -of default=noprint_wrappers=1 ".superpowers/sdd/2026-12-15-image-video-quality/hero-master.mpeg"
```

Output:
```
codec_name=mpeg2video
width=1280
height=720
r_frame_rate=24/1
duration=10.000000
bit_rate=11059200
duration=10.057144
size=14974761
bit_rate=11911740
```

1280×720 (< 1080), so the controller ruling applies — no BLOCKED. Full stream probe also showed a stereo MP2 audio track (384 kbps) in the master; the existing hero file is video-only and the `<video>` is muted/autoplay, so audio was dropped (`-an`) to match existing behaviour.

Existing file before transcode (for comparison):
```
ffprobe public/media/hero-studio.mp4 → h264, 1280×720, yuv420p, bit_rate=1250303, duration=10.0, size=1566436
```

## Step 2 — Transcode + Home.jsx

Pre-check: `Test-Path public/media/hero-studio-hq.mp4` → `False` (no overwrite risk).

ffmpeg command used:
```
ffmpeg -y -i ".superpowers/sdd/2026-12-15-image-video-quality/hero-master.mpeg" -an -c:v libx264 -pix_fmt yuv420p -crf 17 -preset slow -movflags +faststart "public/media/hero-studio-hq.mp4"
```
ffmpeg tail: `Starting second pass: moving the moov atom to the beginning of the file` (faststart confirmed), `video:4926KiB`, `kb/s:4034.42`.

Output probe (`ffprobe ... public/media/hero-studio-hq.mp4`):
```
codec_name=h264
width=1280
height=720
pix_fmt=yuv420p
r_frame_rate=24/1
bit_rate=4034972
duration=10.000000
size=5047321
bit_rate=4037856
```
→ native 1280×720, ~4.03 Mbps (vs 1.25 Mbps before, 3.2×), 5,047,321 bytes (~4.8 MiB, inside the expected 4–7 MB range), H.264 High profile, yuv420p, faststart.

Home.jsx change (only the `<video>` comment + src; poster and quality={90} Images untouched):
```diff
     {/* Looping hero film (studio clip supplied via Google Drive
-        1YqEbphd7gJ-gIq_Ss1YCI44XcF9I4vo4, hosted locally as hero-studio.mp4);
-        poster is a frame from the same clip so there is no visual jump when
-        playback starts. SiteBehavior holds it still for reduced-motion users. */}
+        1YqEbphd7gJ-gIq_Ss1YCI44XcF9I4vo4; source master is 720p (Kling clip),
+        re-encoded at high bitrate as hero-studio-hq.mp4 — no 1080p source
+        exists on Drive); poster is a frame from the same clip so there is
+        no visual jump when playback starts. SiteBehavior holds it still
+        for reduced-motion users. */}
     <video
       className="hero-bg-video h-full w-full bg-[#070708] object-cover"
-      src="/media/hero-studio.mp4"
+      src="/media/hero-studio-hq.mp4"
       poster="/assets/img/home/hero-studio-poster.webp"
```
Verified untouched on disk: `public/media/hero-studio.mp4` — 1,566,436 bytes, LastWriteTime 12/13/2026 10:18:12 PM (unchanged).

## Step 3 — Build

`npm run build` succeeded on first attempt (no "no direct app page entry" error, so no `.next` clean was needed). Full log: `.superpowers/sdd/2026-12-15-image-video-quality/task-3-build.log`. Tail:

```
 ✓ Compiled successfully in 21.9s
   Linting and checking validity of types ...
   Collecting page data ...
   Generating static pages (0/62) ...
   Generating static pages (15/62)
   Generating static pages (30/62)
   Generating static pages (46/62)
 ✓ Generating static pages (62/62)
   Finalizing page optimization ...
   Collecting build traces ...

Route (app)                                 Size  First Load JS
┌ ○ /_not-found                            992 B         104 kB
├ ● /[lang]                                876 B         118 kB
├   ├ /en
├   └ /ar
├ ● /[lang]/about                          876 B         118 kB
├   ├ /en/about
├   └ /ar/about
├ ● /[lang]/about-ceo                      876 B         118 kB
├   ├ /en/about-ceo
├   └ /ar/about-ceo
├ ● /[lang]/contact                       2.9 kB         120 kB
├   ├ /en/contact
├   └ /ar/contact
├ ● /[lang]/expertise                      876 B         118 kB
├   ├ /en/expertise
├   └ /ar/expertise
├ ● /[lang]/work                         27.3 kB         145 kB
├   ├ /en/work
├   └ /ar/work
├ ● /[lang]/work/[slug]                    188 B         118 kB
├   ├ /en/work/motorino-the-capital
├   ├ /en/work/yashmak
├   ├ /en/work/ghareeb-el-dar
├   └ [+43 more paths]
└ ƒ /api/contact                           123 B         103 kB
+ First Load JS shared by all             103 kB
  ├ chunks/255-73938ce8a8eac1ad.js       46.6 kB
  ├ chunks/4bd1b696-c023c6e3521b1417.js  54.2 kB
  └ other shared chunks (total)             2 kB


ƒ Middleware                             34.5 kB

○  (Static)   prerendered as static content
●  (SSG)      prerendered as static HTML (uses generateStaticParams)
ƒ  (Dynamic)  server-rendered on demand
```

62 static pages as expected. (Build log also prints LightningCSS warnings about garbled dimension tokens such as `9００px` in `max-[900px]` rules during CSS processing — compilation still succeeded; left alone per this task's touch-only constraint. See Concerns.)

## Step 4 — Verify

### scan_assets
Command: `node tools/scan_assets.js` (full output: `task-3-scan.log` in this folder)

```
refs: 211, missing: 68
/media/stills/abu-siraj-01.webp
    <- content\work-data.js
/media/stills/abu-siraj-02.webp
    <- content\work-data.js
... (68 entries, ALL "<- content\work-data.js")
```

Brief expected `missing: 0` — NOT met. All 68 missing refs are `/media/stills/*` paths referenced only from `content/work-data.js` (e.g. `motorino-08..17.webp`, `ali-ismail-08..13.webp`, `abu-siraj-01..04.webp`, `al-sadanah-01..04.webp`, `ghareeb-el-dar-08..13.webp`, `my-film.webp`, etc.); spot-checks confirm they are genuinely absent on disk (`Test-Path public/media/stills/motorino-08.webp` → False; only `motorino-02..07` exist).

Why this is pre-existing / not caused by Task 3:
- This task's only asset changes: created `hero-studio-hq.mp4` (exists → not in missing list; `Select-String hero-studio` on the scan log → no matches) and swapped one existing-file ref (`hero-studio.mp4`) for another existing-file ref (`hero-studio-hq.mp4`). Neither can add a missing ref.
- `content/work-data.js` LastWriteTime is 12/15/2026 10:53:08 PM, before this task's edits (~11:29 PM); I did not modify it.
- Fixing 68 missing stills is outside this task's binding touch-only scope (new mp4 + Home.jsx src/comment). It needs its own task (project tooling exists: `python tools/fill_missing_images.py`).

### Served-page spot check
Started `npx next start -p 3333` in background (never `next dev`), fetched with curl.exe:
- `GET /en` → HTTP 200, 320,269 bytes (saved as `task-3-en.html`)
- `GET /en/work/ghareeb-el-dar` → HTTP 200, 146,275 bytes (saved as `task-3-detail.html`; slug chosen because `content/work-data.js` line 225 has `embed: 'https://www.youtube-nocookie.com/embed/QESqpHQxNaY'`)

Assertions:
- (a) Optimizer URLs contain `q=90` — PASS. `/en`: 58 matches of `/_next/image?...q=90`; detail page: 192 matches. Samples:
  - `/_next/image?url=%2Fassets%2Fimg%2Fhome%2Freel-collage.webp&w=384&q=90`
  - `/_next/image?url=%2Fmedia%2Fstills%2Fghareeb-el-dar-frame.webp&w=640&q=90`
- (b) HTML references `hero-studio-hq.mp4` — PASS. 2 occurrences in `/en` HTML; exact old ref `hero-studio.mp4` → 0. Rendered tag:
  `<video class="hero-bg-video h-full w-full bg-[#070708] object-cover" src="/media/hero-studio-hq.mp4" poster="/assets/img/home/hero-studio-poster.webp" autoPlay="" muted="" loop="" playsInline="" preload="auto">`
  Also: `curl -I /media/hero-studio-hq.mp4` → `200 OK`, `Content-Type: video/mp4`, `Content-Length: 5047321`, `Cache-Control: public, max-age=604800`.
- (c) Built chunk contains `vq=hd1080` — PASS. Found in `.next/static/chunks/812-ada51e2dc9b094fc.js`:
  `(/youtube(-nocookie)?\.com\/embed\//.test(t)?"&vq=hd1080":"")`
  Detail HTML also contains the `youtube-nocookie.com/embed/QESqpHQxNaY` embed URL (2 occurrences).

### Server shutdown
`Get-NetTCPConnection -LocalPort 3333 -State Listen` → PID 9844 (node) → `Stop-Process -Force`. After: 0 listeners on 3333, `curl http://localhost:3333/en` → http_code 000 / exit 7 (connection refused). Background shell exited with code 1 (killed process) — expected.

## Self-review
- Scope: only created `public/media/hero-studio-hq.mp4` and edited the two Home.jsx spots (comment + src). No other files touched by me (the large pre-existing uncommitted diff in the repo from Tasks 1–2/earlier work was left as-is; no commit made).
- `hero-studio.mp4` untouched (size/mtime unchanged, verified after transcode and again after server stop).
- Native 1280×720 kept (no upscale), CRF 17 / preset slow / yuv420p / faststart per ruling; output probed.
- Build green at 62 pages; served HTML confirms q=90, new hero src, and the vq=hd1080 chunk.

## Concerns
1. `scan_assets.js` reports `missing: 68`, not the expected `0`. All 68 are `/media/stills/*` refs from `content/work-data.js` (pre-existing relative to this task; that file is outside my allowed touch scope). Recommend a follow-up task to fill/trim those refs (e.g. `python tools/fill_missing_images.py`), then re-run the scan. None of the 68 relate to the hero video/images.
2. Build emitted LightningCSS CSS warnings with garbled dimension tokens (`max-[9００px]`, "Unexpected token Dimension") — build still compiled and generated all 62 pages. Not investigated/fixed here due to touch-only constraint; may be PowerShell UTF-8 console mangling of the log (known project gotcha), but worth a glance in a separate task.
3. New hero file is ~3.2× the old one's bitrate/size (5.0 MB vs 1.57 MB) with `preload="auto"` on a full-viewport autoplay video — by design per the HQ ruling; poster still covers first paint.
