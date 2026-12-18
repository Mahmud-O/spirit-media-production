# Image & Video Quality Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Raise image quality to 90 sitewide and make video playback start at the highest available quality (YouTube `vq=hd1080` hint; real 1080p hero film file), honestly bounded by what Drive/YouTube allow.

**Architecture:** next/image `quality={90}` per component (Next 15.5 has no global default; `images.qualities:[90]` in config allows it). Quality hint injected centrally in SiteBehavior's existing non-Drive embed path. Hero film replaced from its Drive master under a new filename.

**Tech Stack:** Next.js 15.5 App Router, next/image, ffmpeg/ffprobe, Node build tooling.

**Spec:** `docs/superpowers/specs/2026-12-15-image-video-quality-design.md`

## Global Constraints
- Never overwrite an image/video in place (7d cache TTL): replacement hero film gets a new filename.
- Tailwind classes stay literal; this plan adds no classes.
- Build must pass and `node tools/scan_assets.js` must report `missing: 0`.
- SVG logo `<Image unoptimized>` usages stay untouched.

## Review Focus
- An `<Image>` missing `quality={90}` or config rejecting the value (400 at runtime) — pinned by the scripted check in Task 1 Step 4 and the build in Task 3.
- YouTube URL already carrying a query string (`?rel=0` etc.) — hint must use `&`, not a second `?`; and must not double-append on re-click (existing `if (iframe) return` guards the node, URL built once in `make()`).
- Drive URLs must NOT get the hint (useless there, and Drive path loads via observer with `make(false)`) — pinned in Task 2.
- Hero master download fails or is 720p — fallback is keep current file + report, never upscale-and-claim.
- New hero filename left unreferenced or old src still pointed at — pinned by scan_assets + grep in Task 3.

---

### Task 1: Image quality 90 everywhere

**Files:**
- Modify: `next.config.mjs` (images block), `components/Header.jsx`, `components/Footer.jsx`, `components/pages/Home.jsx`, `components/pages/About.jsx`, `components/pages/Ceo.jsx`, `components/pages/Contact.jsx`, `components/pages/Expertise.jsx`, `components/pages/Work.jsx`, `components/pages/WorkPanel.jsx`, `components/pages/ProjectDetails.jsx`

**Interfaces:**
- Produces: every optimized `<Image>` carries `quality={90}`; config `images.qualities: [90]`.

- [ ] **Step 1: Baseline check (failing test)** — run: `grep -rn "quality" components next.config.mjs` → expect no `quality={` props (only prose matches).
- [ ] **Step 2: Config** — in `next.config.mjs` images block add `qualities: [90],` (keep `formats`, `minimumCacheTTL: 604800`).
- [ ] **Step 3: Components** — add `quality={90}` to every `<Image>` that is not `unoptimized` (SVG logos in Header/Footer excluded). Use a scripted insert anchored on `<Image` tags, then review the diff file by file; multi-line tags (WorkPanel, ProjectDetails, Expertise) get the prop inside the existing tag, no class changes.
- [ ] **Step 4: Verify** — script: count `<Image` occurrences vs `quality={90}` occurrences excluding `unoptimized` ones → equal; `npx eslint` if configured, else build in Task 3.

### Task 2: YouTube 1080p hint in SiteBehavior

**Files:**
- Modify: `components/SiteBehavior.jsx:136-141` (`make()` inside `.reel-frame[data-embed]` handler)

**Interfaces:**
- Consumes: existing `src`, `drive` flag, `auto` param of `make(auto)`.
- Produces: for YouTube embeds, URL gains `autoplay=1&playsinline=1&rel=0&vq=hd1080` (existing separator logic extended); Drive and Vimeo URLs unchanged.

- [ ] **Step 1: Baseline** — read `make()`: non-Drive auto URL is `url + sep + 'autoplay=1&playsinline=1&rel=0'`, no `vq`.
- [ ] **Step 2: Implement** — in the `if (auto && !drive)` branch, detect YouTube (`/youtube(-nocookie)?\.com\/embed\//`) and append `&vq=hd1080` to that same param string. Drive/Vimeo untouched. No change to `make(false)` observer path.
- [ ] **Step 3: Verify** — grep the built client chunk after Task 3 build for `vq=hd1080`; confirm Drive strings in components unchanged.

### Task 3: Hero film 1080p + build verification

**Files:**
- Create: `public/media/hero-studio-1080.mp4` (only if master ≥1080p)
- Modify: `components/pages/Home.jsx:13-22` (`src` only, if replaced) + its comment
- Test: build + asset scan + served-page spot check

**Interfaces:**
- Consumes: Drive master ID `1YqEbphd7gJ-gIq_Ss1YCI44XcF9I4vo4` (Home.jsx comment).

- [ ] **Step 1: Fetch & probe master** — download via `https://drive.google.com/uc?export=download&id=1YqEbphd7gJ-gIq_Ss1YCI44XcF9I4vo4` to temp; `ffprobe` width/height/bit_rate. If download fails or height <1080 → skip replacement, keep current 720p file, report to user. No upscale.
- [ ] **Step 2: Transcode (if ≥1080p)** — ffmpeg to 1920×1080, H.264 CRF 18–20, `+faststart`, new filename `hero-studio-1080.mp4`; probe output to confirm 1920×1080; update Home.jsx `src` + comment. Poster unchanged (frame of same clip).
- [ ] **Step 3: Build** — `rm -rf .next` if needed, `npm run build` → expect success, 62 static pages.
- [ ] **Step 4: Verify** — `node tools/scan_assets.js` → `missing: 0`; start prod server on 3333, curl home + one YouTube project page, assert optimizer URLs contain `q=90` and page HTML references new hero file (if replaced); stop server.

## Self-review
- Spec coverage: images → Task 1; YouTube hint → Task 2; Drive no-op documented → Task 2 interfaces + spec; hero master conditional → Task 3 Steps 1–2 with honest fallback; verify commands → Task 3 Steps 3–4. Vimeo consciously unchanged (spec non-goal). No gaps.
- Step scan: every step names one action + checkable result; no TBDs; fallback branches are decided here, not left open.
- Type consistency: `quality={90}` / `qualities: [90]` / `vq=hd1080` used identically in spec, plan, and tasks. `make(auto)` signature unchanged.
- Review Focus items each map to a task check (listed above).
- Proportion: plan ≈ spec length; code bodies omitted except exact strings the spec pins.
