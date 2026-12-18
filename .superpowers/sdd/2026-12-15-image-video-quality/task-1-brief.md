# Task 1 brief: Image quality 90 everywhere

(Extracted from docs/superpowers/plans/2026-12-15-image-video-quality.md — your requirements, exact values verbatim.)

**Files:**
- Modify: `next.config.mjs` (images block), `components/Header.jsx`, `components/Footer.jsx`, `components/pages/Home.jsx`, `components/pages/About.jsx`, `components/pages/Ceo.jsx`, `components/pages/Contact.jsx`, `components/pages/Expertise.jsx`, `components/pages/Work.jsx`, `components/pages/WorkPanel.jsx`, `components/pages/ProjectDetails.jsx`

**Interfaces:**
- Produces: every optimized `<Image>` carries `quality={90}`; config `images.qualities: [90]`.

- [ ] **Step 1: Baseline check (failing test)** — run: `grep -rn "quality" components next.config.mjs` → expect no `quality={` props (only prose matches).
- [ ] **Step 2: Config** — in `next.config.mjs` images block add `qualities: [90],` (keep `formats`, `minimumCacheTTL: 604800`).
- [ ] **Step 3: Components** — add `quality={90}` to every `<Image>` that is not `unoptimized` (SVG logos in Header/Footer excluded). Use a scripted insert anchored on `<Image` tags, then review the diff file by file; multi-line tags (WorkPanel, ProjectDetails, Expertise) get the prop inside the existing tag, no class changes.
- [ ] **Step 4: Verify** — script: count `<Image` occurrences vs `quality={90}` occurrences excluding `unoptimized` ones → equal; `npx eslint` if configured, else build in Task 3.

## Global constraints (binding)
- Never overwrite an image/video in place (7d cache TTL) — n/a here, don't touch media files.
- Tailwind classes stay literal; this task adds no classes and changes no className.
- SVG logo `<Image unoptimized>` usages stay untouched (no quality prop).
- Do NOT git commit anything (see controller ruling — tree has pre-existing uncommitted work).
- Do not dispatch subagents; do all work yourself.
