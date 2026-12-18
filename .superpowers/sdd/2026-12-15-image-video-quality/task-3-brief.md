# Task 3 brief: Hero film HQ re-encode + build verification

(From docs/superpowers/plans/2026-12-15-image-video-quality.md Task 3, amended by controller ruling after probing the master — see below.)

**Files:**
- Create: `public/media/hero-studio-hq.mp4`
- Modify: `components/pages/Home.jsx` (`<video>` src + its comment only)
- Test: build + asset scan + served-page spot check

## Controller ruling (supersedes plan Task 3 Steps 1-2 fallback)
The Drive master (already downloaded for you at `.superpowers/sdd/2026-12-15-image-video-quality/hero-master.mpeg`) probes as **1280×720 MPEG-2, 11.06 Mbps, 24fps, 10.06s** — it is 720p, NOT 1080p. The current `public/media/hero-studio.mp4` is a weak 1.25 Mbps H.264 encode of it.
- Do NOT upscale to 1920×1080 (fake pixels, dishonest).
- DO re-encode from the master at high quality, native 1280×720: H.264, CRF 17, preset medium/slow, `+faststart`, yuv420p. New file `public/media/hero-studio-hq.mp4`. Expected ~4-7MB for 10s.
- Probe the output with ffprobe and record width/height/bit_rate/size in your report.
- Point Home.jsx `<video src>` at `/media/hero-studio-hq.mp4`; update the comment above it to state: source master is 720p (Kling clip), re-encoded at high bitrate; no 1080p source exists on Drive. Poster unchanged. No other Home.jsx changes (Task 1 already added quality={90} to its Images — do not touch those).

- [ ] **Step 1: Verify master probe yourself** — ffprobe `.superpowers/sdd/2026-12-15-image-video-quality/hero-master.mpeg` (expect 1280×720). If it unexpectedly probes ≥1080p height, STOP and report BLOCKED with the probe output (ruling assumed 720p).
- [ ] **Step 2: Transcode** — ffmpeg (already on PATH; previous session used it) from the master to `public/media/hero-studio-hq.mp4` per ruling settings; ffprobe output; edit Home.jsx src + comment.
- [ ] **Step 3: Build** — if build errors with "no direct app page entry", `rm -rf .next` first (PowerShell: `Remove-Item -Recurse -Force .next`), then `npm run build`. Expect success, 62 static pages. Record tail of output.
- [ ] **Step 4: Verify** — `node tools/scan_assets.js` → expect `missing: 0`. Then start prod server: `npx next start -p 3333` (background), curl `/en` and one YouTube project detail page (pick a slug whose embed is youtube-nocookie from content/work-data.js), assert: (a) optimizer image URLs contain `q=90`, (b) HTML references `hero-studio-hq.mp4`, (c) built client chunk contains `vq=hd1080` (grep `.next/static` chunks). Stop server by killing the process listening on 3333 (Get-NetTCPConnection → Stop-Process). NEVER run `next dev`.

## Global constraints (binding)
- Never overwrite an existing media file in place — new filename only; `hero-studio.mp4` stays on disk untouched.
- Do NOT git commit. Do not dispatch subagents.
- Touch ONLY: create `public/media/hero-studio-hq.mp4`, edit Home.jsx video src/comment lines. Nothing else.
