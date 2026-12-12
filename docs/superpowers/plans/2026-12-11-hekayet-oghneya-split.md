# Story of a Song — Split into 4 Standalone Projects: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the single `hekayet-oghneya` series project (with its Episodes section) by four standalone projects in Our Work, each with its own synopsis, player, promo, poster and frame-grabbed thumbnails.

**Architecture:** Data-only change plus assets: `content/work-data.js` is the source of truth; detail routes and the Work list are generated from `SPIRIT_WORKS` (`generateStaticParams`, division bands). No component changes needed — `ProjectDetails` already renders a normal project (hero/film/promo/poster/stills) and `WorkPanel` picks poster/hero/cards from the same fields. Old slug redirects in `middleware.js`.

**Tech Stack:** Next.js 15.5 App Router, ESM data file, ffmpeg/PIL for frame grabs, Next image optimizer (webp/avif).

**Spec:** Approved shape in conversation 2026-12-11: replace the series entry entirely with the 4 episodes, frame-grab thumbnails (episodes 2–4 posters are blank 7.6KB plates today).

## Global Constraints

- All copy bilingual `{en, ar}`; Arabic verbatim from the client's existing per-episode synopsis segments.
- `division: 'full'`, `year: 2021`, same Al Jazeera Documentary executive-production role for all four.
- Data paths have NO leading slash (prefixed by `mediaPath`/`mp` helpers).
- Tailwind classes must stay literal strings (no template-interpolated arbitrary classes) — no component edits planned.
- `npm run build` must pass (56→59 static pages: −1 series ×2 langs +4 episodes ×2 langs = +6), `node tools/scan_assets.js` must report missing: 0.

## Review Focus

- Ep2 has no YouTube/full-film link — its player comes from the Drive promo only; frame must come from that promo.
- Old URL `/[lang]/work/hekayet-oghneya` must not 404 — redirect, don't leave a hole.
- Frame grabs must not be black/title-card frames; pick visually checked, representative frames.
- Split synopsis must preserve each episode's exact client text (no dropped/duplicated segment).
- Missing `hekaya-01.webp`/`hekaya-08.webp` refs disappear with the series entry; nothing new may dangle.

---

### Task 1: Frame-grab thumbnails for episodes 2–4 (and ep1 hero check)

**Files:**
- Create: `public/media/stills/{zeina-zeina,ma-tezawqini-ya-mama,el-postagiyya-eshtakou}-hero.webp` (1280×720)
- Create: `public/media/stills/<slug>-01.webp` (900×1200 3:4 crop, used as `image` + `poster`)
- Create: `public/media/posters/<slug>.webp` (same 3:4 webp, the downloadable poster)
- Reuse: `media/stills/hekaya-ep1.webp` as ep1 poster/image; existing `media/stills/hekaya-hero.webp` as ep1 hero

**Interfaces:**
- Consumes: Drive promo file IDs (ep2 `1UBEbQqVXhIgN6tVqbgFV2tc_5YyofZsM`, ep3 `1bsK8yOBD9mNRPr_Mwf-8tw46G8mAN-Ts`, ep4 `1JynHak9ztdurB5TQFi7FMpczwtBBRu02`), YouTube IDs (ep1 `Tffjs7RU4fQ`, ep3 `cwYXiFgBdWM`, ep4 `-HvkAfGZ0po`)
- Produces: the stills/poster webp paths referenced by Task 2

- [ ] **Step 1:** Download the 3 Drive promos (`uc?export=download`), ffprobe durations
- [ ] **Step 2:** Extract candidate frames with ffmpeg at ~20/40/60% of each promo; view them, pick one representative non-black frame per episode (subject centred for the 3:4 crop)
- [ ] **Step 3:** For ep1, view `hekaya-hero.webp`; keep it as hero, keep `hekaya-ep1.webp` sheet as poster/image
- [ ] **Step 4:** Convert picks with PIL: 1280×720 hero webp + 900×1200 centre-crop webp (stills + posters copies)
- [ ] **Step 5:** Verify: read back all 7 new images, confirm none is the blank plate/black frame

### Task 2: Split the data entry into four projects

**Files:**
- Modify: `content/work-data.js` (replace the `hekayet-oghneya` block, ~lines 320–381)

**Interfaces:**
- Consumes: Task 1 asset paths
- Produces: slugs `wah-ya-abd-el-wadoud`, `zeina-zeina`, `ma-tezawqini-ya-mama`, `el-postagiyya-eshtakou` at the same array position (after `ali-ismail`, before `otsuka`), each: `year 2021`, `division 'full'`, `category 'Documentary'` (+ ar), episode `role`, episode `desc`, its own synopsis segment, `image`, `hero`, `poster`, `watch`/`embed` (YouTube where it exists; ep2 is promo-only — no `embed`/`watch`, so its single player is the Promo section, no duplicate), `promo`, `gallery` (only visually-certain stills: ep2 ← `hekaya-06.webp` Nubian henna, ep4 ← `hekaya-04.webp` Postagiyya portraits; ep1/ep3 `[]`). No `episodes` key on any of them.

- [ ] **Step 1:** Replace the old block with the 4 entries, splitting the combined synopsis verbatim per episode and dropping the now-redundant `<b>Title.</b>` lead-ins
- [ ] **Step 2:** Check the file parses: `node -e "import('./content/work-data.js').then(m=>console.log(m.SPIRIT_WORKS.filter(w=>w.id.includes('hekaya')||/(wah|zeina|tezawqini|postagiyya)/.test(w.id)).map(w=>w.id)))"`

### Task 3: Redirect the old series URL

**Files:**
- Modify: `middleware.js`

**Interfaces:**
- Consumes: Task 2 slug `wah-ya-abd-el-wadoud`
- Produces: `/(en|ar)/work/hekayet-oghneya` → `/$1/work/wah-ya-abd-el-wadoud`

- [ ] **Step 1:** Add the pattern + matcher entry following the existing `PROJECT_PATH` style

### Task 4: Verify

- [ ] **Step 1:** `node tools/scan_assets.js` → missing: 0
- [ ] **Step 2:** `npm run build` (clean `.next` first if needed) → 59 static pages, no errors
- [ ] **Step 3:** Start server on a free port, curl the 4 new detail URLs + old slug redirect in both langs; check titles/players present
- [ ] **Step 4:** Update project memory (page count 59, series split, frame sources)
