# Task 1 report: Image quality 90 everywhere

## Status: DONE

## Step 1 — Baseline (before any edit)

Command: `grep -rn "quality" components next.config.mjs` (via grep tool on `components/` and on `next.config.mjs`)

Result: **no `quality={` props anywhere** — only prose matches, exactly as the brief expected:

- `components/pages/Home.jsx:316` — "…uncompromising production quality…"
- `components/pages/Home.jsx:850` — "A proven commitment to quality, authenticity…"
- `components/pages/Ceo.jsx:48` — "…professional, high-quality content…"
- `next.config.mjs` — no matches at all.

Pre-edit inventory (node script over `components/` + `app/`, counting `<Image` tags):
34 tags total across the brief's file list, and no `<Image>` exists anywhere else in
`components/` or `app/` — so the brief's file list is complete:

| File | `<Image>` tags | `unoptimized` |
|---|---|---|
| components/Header.jsx | 1 | 1 (SVG logo) |
| components/Footer.jsx | 1 | 1 (SVG logo) |
| components/pages/Home.jsx | 6 | 0 |
| components/pages/About.jsx | 8 | 0 |
| components/pages/Ceo.jsx | 1 | 0 |
| components/pages/Contact.jsx | 1 | 0 |
| components/pages/Expertise.jsx | 2 | 0 |
| components/pages/Work.jsx | 1 | 0 |
| components/pages/WorkPanel.jsx | 6 | 0 |
| components/pages/ProjectDetails.jsx | 7 | 0 |

Expected after the change: 32 optimized tags get `quality={90}`; 2 SVG logos untouched.

## Step 2 — Config

`next.config.mjs`, images block: added `qualities: [90],` between `formats` and
`minimumCacheTTL: 604800` (both kept verbatim). Final block:

```js
images: {
  formats: ['image/avif', 'image/webp'],
  qualities: [90],
  minimumCacheTTL: 604800,
}
```

## Step 3 — Components

Method: scripted insert anchored on `<Image` tags (temp script outside the repo:
`C:\Users\Administrator\AppData\Local\Temp\opencode\add-quality.js`). For each tag it
locates the closing `/>`, skips the tag if it contains `unoptimized` or an existing
`quality=`, then:

- single-line tags: `<Image ` → `<Image quality={90} ` (inline, after `<Image`)
- multi-line tags: inserts its own line `quality={90}` with the same indentation as
  the following prop line, directly under `<Image`

Script output: inserted Home 6, About 8, Ceo 1, Contact 1, Expertise 2, Work 1,
WorkPanel 6, ProjectDetails 7 → **TOTAL inserted: 32**; skipped exactly the 2 SVG
logos (Header.jsx, Footer.jsx — both `/assets/img/logo-mark.svg` with `unoptimized`).
Header.jsx/Footer.jsx were not written at all (0 inserts → file untouched by me).
No `className`, `sizes`, `src`, or any other prop was modified; no media files touched;
no commit made.

Per-file result:

- `next.config.mjs` — `qualities: [90]` added (1 line).
- `components/Header.jsx` — unchanged (sole `<Image>` is `unoptimized` SVG logo).
- `components/Footer.jsx` — unchanged (sole `<Image>` is `unoptimized` SVG logo).
- `components/pages/Home.jsx` — 6 single-line inserts (lines 190, 227, 512, 688, 861, 1268 pre-edit numbering).
- `components/pages/About.jsx` — 8 single-line inserts (lines 8, 99, 136, 170, 215, 260, 373, 477).
- `components/pages/Ceo.jsx` — 1 multi-line insert (now line 78).
- `components/pages/Contact.jsx` — 1 multi-line insert (now line 10).
- `components/pages/Expertise.jsx` — 2 multi-line inserts (now lines 9, 229).
- `components/pages/Work.jsx` — 1 multi-line insert (now line 22).
- `components/pages/WorkPanel.jsx` — 5 multi-line inserts (now lines 72, 133, 216, 254, 322) + 1 single-line (`return <Image …/>` at line 87, `PlainImage`).
- `components/pages/ProjectDetails.jsx` — 2 multi-line inserts (now lines 64, 453) + 5 single-line inserts (now lines 185, 254, 331, 362, 383), including the inline ternary `<Image>` at line 185.

## Step 4 — Verification

No ESLint is configured (no eslint config file, no `eslint` script/dependency in
`package.json` — scripts are only dev/build/start), so per the brief the build check
defers to Task 3.

Verification script (per-tag parse: splits each file on `<Image` … `/>` segments,
asserts every non-`unoptimized` tag contains `quality={90}` exactly once and no
`quality=` at all on `unoptimized` tags, plus config assertions):
`node "C:\Users\Administrator\AppData\Local\Temp\opencode\verify-quality.js"`

Output (exit 0):

```
components/Header.jsx: tags=1 optimized=0 unopt=1 quality90=0
components/Footer.jsx: tags=1 optimized=0 unopt=1 quality90=0
components/pages/Home.jsx: tags=6 optimized=6 unopt=0 quality90=6
components/pages/About.jsx: tags=8 optimized=8 unopt=0 quality90=8
components/pages/Ceo.jsx: tags=1 optimized=1 unopt=0 quality90=1
components/pages/Contact.jsx: tags=1 optimized=1 unopt=0 quality90=1
components/pages/Expertise.jsx: tags=2 optimized=2 unopt=0 quality90=2
components/pages/Work.jsx: tags=1 optimized=1 unopt=0 quality90=1
components/pages/WorkPanel.jsx: tags=6 optimized=6 unopt=0 quality90=6
components/pages/ProjectDetails.jsx: tags=7 optimized=7 unopt=0 quality90=7
TOTAL: tags=34 optimized=32 unopt=2 quality90=32 match=true
next.config qualities[90]+formats+TTL: true
NO PROBLEMS
```

Cross-check: `grep "quality=\{90\}" components` → 32 matches, all inside `<Image>` tags.

## Self-review

- Reviewed every hunk: `git diff` filtered to quality lines on the 11 listed files
  (next.config.mjs diff vs HEAD is exactly the one `qualities: [90],` line; the large
  component diffs vs HEAD are the pre-existing uncommitted refactor, not mine — my
  change per file is only the inserts above, and the controller's pre-task snapshot
  will show exactly that).
- Spot-read the multi-line hunks (WorkPanel.jsx:71-88, ProjectDetails.jsx:63-73,
  Expertise.jsx:8-16, next.config.mjs:5-11): prop sits inside the existing tag, own
  line aligned with sibling props, no className changes anywhere.
- Header/Footer: verified untouched by this task (0 inserts, files not rewritten);
  their `unoptimized` SVG logo tags carry no `quality` prop.
- Script preserved bytes outside the inserts (only `<Image` prefix / new line added);
  line endings untouched. Git's "LF will be replaced by CRLF" warnings are repo-wide
  pre-existing.

## Concerns

1. **Pre-existing corruption spotted, NOT fixed (out of scope):** `About.jsx:135-136`
   contains fullwidth Unicode digits (e.g. `max-[9００px]`, `sizes="(max-width: 9００px)
   1００vw, 5４vw"`, `opacity-9０`). This predates my edit (present in the same snapped
   lines; my insert only added `quality={90} ` and preserved the rest byte-for-byte)
   — but those classes/sizes are effectively dead CSS. Fixing it means className
   changes, which this task forbids; flagging for the controller as a separate fix.
2. Build/ESLint verification deferred to Task 3 per brief (no ESLint configured).
3. Nothing else: no other `<Image>` usages exist outside the brief's file list.
