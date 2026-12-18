# Task 2 brief: YouTube 1080p hint in SiteBehavior

(Extracted from docs/superpowers/plans/2026-12-15-image-video-quality.md — your requirements, exact values verbatim.)

**Files:**
- Modify: `components/SiteBehavior.jsx:136-141` (`make()` inside `.reel-frame[data-embed]` handler)

**Interfaces:**
- Consumes: existing `src`, `drive` flag, `auto` param of `make(auto)`.
- Produces: for YouTube embeds, URL gains `autoplay=1&playsinline=1&rel=0&vq=hd1080` (existing separator logic extended); Drive and Vimeo URLs unchanged.

- [ ] **Step 1: Baseline** — read `make()`: non-Drive auto URL is `url + sep + 'autoplay=1&playsinline=1&rel=0'`, no `vq`.
- [ ] **Step 2: Implement** — in the `if (auto && !drive)` branch, detect YouTube (`/youtube(-nocookie)?\.com\/embed\//`) and append `&vq=hd1080` to that same param string. Drive/Vimeo untouched. No change to `make(false)` observer path.
- [ ] **Step 3: Verify** — grep the built client chunk after Task 3 build for `vq=hd1080`; confirm Drive strings in components unchanged. (Step 3's build part is executed in Task 3; your part: source-level check that only the YouTube branch changes and Drive/Vimeo paths are byte-identical.)

## Global constraints (binding)
- Drive preview URLs must NOT gain any parameter (Drive has no quality param; its observer path uses `make(false)`).
- Vimeo URL unchanged (no reliable default-quality parameter exists).
- Hint separator must respect existing `?`/`&` logic — never produce a second `?`.
- URL is built once inside `make()` guarded by `if (iframe) return iframe;` — do not break that guard (no double-append on re-click).
- Do NOT git commit. Do not dispatch subagents.
