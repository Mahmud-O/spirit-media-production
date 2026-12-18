# Image & video quality — design (Option A)

Date: 2026-12-15 · Approved by user (approaches presented, Option A picked)

## Intent
Images look soft and videos start below 1080p. Raise both as far as the platforms allow, without changing hosting.

## Findings that shape this
- No `quality` prop anywhere → next/image uses default 75 (verified in Next 15.5 docs; no global default exists, only `images.qualities` allowlist in next.config).
- Home hero film `public/media/hero-studio.mp4` is itself 1280×720 — no player setting fixes a 720p source.
- YouTube embeds (~14 projects): no official force-1080p parameter; undocumented `vq=hd1080` is a best-effort hint, still subject to player size/bandwidth.
- Google Drive `/preview` embeds (showreel + most projects): Drive exposes no quality parameter; player auto-selects up to 1920×1080 by connection. Cannot be forced from code.
- One Vimeo embed: no reliable default-quality parameter; left unchanged.

## Approaches considered
- **A (picked):** images quality 90 + config allowlist; `vq=hd1080` hint on YouTube embeds at injection time (SiteBehavior); hero mp4 replaced from its Drive master if the master is ≥1080p (re-encoded high bitrate, new filename per cache rule). Fast, no hosting change. Tradeoff: Drive/YouTube quality remains platform-controlled, best-effort only.
- **B (rejected for now):** self-host every Drive video as local 1080p mp4 in a native player. True control, but masters up to ~700MB need transcoding and the site server carries all bandwidth.
- **C (rejected):** quality 100 everywhere — marginal gain over 90, much heavier pages.

## Changes
1. `next.config.mjs`: add `images.qualities: [90]` (keep formats/TTL).
2. Every `<Image>` in components (Header, Footer, Home, About, Ceo, Contact, Expertise, Work, WorkPanel, ProjectDetails): add `quality={90}`. SVG logos already `unoptimized` — skip those (quality is a no-op there, but harmless; skip to keep diff clean).
3. `components/SiteBehavior.jsx` embed injection: for non-Drive (YouTube/Vimeo) URLs append quality hint on click-to-play — YouTube: `vq=hd1080`. Data-file embeds in `content/work-data.js` stay clean; hint applied centrally so promo/project players all benefit. Vimeo (`player.vimeo.com/...`): append nothing reliable exists — leave, documented.
4. Hero film: download Drive master `1YqEbphd7gJ-gIq_Ss1YCI44XcF9I4vo4` (ID from Home.jsx comment), probe resolution. If ≥1080p: transcode to 1920×1080 high-bitrate mp4 at a NEW filename (never overwrite in place — 7d cache), point Home.jsx `src` at it, poster stays. If master is 720p: keep current file, report that client must supply a 1080p master. If download fails (permissions/quota): same fallback + report.

## Non-goals
- No self-hosting of Drive catalog (Option B), no YouTube migration, no source-image re-exports (quality bump only helps where sources have headroom; lightbox already serves full-size files).

## Verify
- `npm run build` passes; `node tools/scan_assets.js` → missing: 0.
- Spot-check a served page: optimizer URLs contain `q=90`; a YouTube project player URL gains `vq=hd1080`; hero video probes 1920×1080.
