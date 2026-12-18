# SDD ledger — plan: docs/superpowers/plans/2026-12-15-image-video-quality.md

Spec: docs/superpowers/specs/2026-12-15-image-video-quality-design.md
BASE (git HEAD at start): a9d2d2e — note: working tree carries large pre-existing uncommitted refactor; HEAD is NOT the current site state.

## Rulings (setup)
- Ruling: No worktree; work in place on main checkout — a worktree from HEAD would lose the uncommitted site refactor that IS the current code — cost if wrong: changes land on user's working branch (they chose this execution mode on this checkout).
- Ruling: No per-task git commits; implementers must not commit — committing would sweep unrelated pre-existing uncommitted changes (components/ui.js deletion etc.) into task commits — cost if wrong: no per-task history; full `git diff` still reviewable at the end.
- Ruling: No bash in this PowerShell env (bash not on PATH) → PowerShell equivalents for briefs/review packages; task snapshots in snapshots/task1-before etc., diffs via `git diff --no-index`.

## Pre-flight scan
| Pair | Produces vs consumes | Finding |
|---|---|---|
| T1 ↔ T2 | no shared files or interfaces | clean |
| T1 ↔ T3 | both touch Home.jsx; T1 adds quality={90} to its <Image>s, T3 changes <video> src (line ~15) + comment | clean, sequential order required |
| T2 ↔ T3 | T3 verifies T2's `vq=hd1080` in built chunk | contract matches |
| T1 self | config qualities [90] ↔ prop quality={90}; file list = all grep hits for <Image | clean |
| T2 self | make(auto) + drive flag exist at SiteBehavior.jsx:136-141; youtube-nocookie URLs in data | clean |
| T3 self | master ID from Home.jsx:10 comment; new filename per spec cache rule; 1080p-or-fallback decided in plan | clean |

## Progress
- Setup done. BASE a9d2d2e6a236fc85a79ee73405bce6266e49304f
- Controller probe (Task 3 prep): Drive master 1YqEbphd7gJ-gIq_Ss1YCI44XcF9I4vo4 downloaded OK (14,974,761 B, `kling_20261213_VIDEO_The_camera_6005_0.mpeg`). ffprobe: mpeg2video 1280×720, 24fps, 11.06 Mbps, 10.06s. Current local hero-studio.mp4: h264 1280×720 @1.25 Mbps — a weak encode of this master.
- Ruling: Master is 720p, so no true 1080p hero exists; do NOT upscale/fake 1080p — Task 3 instead re-encodes from the master at high quality (CRF 17, native 1280×720, faststart) to NEW file `public/media/hero-studio-hq.mp4` and points Home.jsx at it; final report must state the 720p source ceiling and that true 1080p needs the client to re-export the Kling clip at 1080p — why: current file wastes the master's detail at 1.25 Mbps; honest quality gain without pretending — cost if wrong: hero file grows ~1.5MB→~5MB (10s loop, poster covers load).
- Master copy stashed for Task 3 implementer: `.superpowers/sdd/2026-12-15-image-video-quality/hero-master.mpeg`
- Task 1: implementer dispatched (frontend-developer, ses_d846a2500ffebCKw43CTkdxwN3), snapshot in snapshots/task1-before (11 files).
- Task 1: complete (no commits per ruling; snapshot diff = 32× quality={90} + config qualities:[90]), review clean (Approved, spec ✅). ⚠️ build/scan_assets deferred to Task 3 by plan.
- Parked finding (Task 1 review, Minor, pre-existing): About.jsx:135-136 fullwidth Unicode digits in classes/sizes (`max-[9００px]`, sizes, `opacity-9０`) — dead CSS, invalid sizes. Out of Task 1 scope (no-className rule). Ruling: park; flag to user at completion as separate 2-line fix — cost if wrong: that one figure keeps loading at 100vw with dead opacity class.
- Task 2: complete (no commits per ruling; snapshot diff = single branch hunk in SiteBehavior.jsx, +vq=hd1080 for YouTube only), review clean (Approved, spec ✅, no issues). ⚠️ built-chunk grep assigned to Task 3.
- Task 3: implementer dispatched with controller ruling (720p master → CRF17 HQ re-encode to hero-studio-hq.mp4, no upscale). Snapshot snapshots/task3-before (Home.jsx post-Task1).
- Task 3: complete (hero-studio-hq.mp4 5,047,321 B h264 1280×720 @4.03Mbps CRF17 faststart; Home.jsx src+comment only; build 62/62; served q=90 ✓, hero ref ✓, vq=hd1080 in chunk ✓), review clean (Approved, spec ✅). Controller independently re-ran scan: missing 68 all /media/stills/* ← content/work-data.js (pre-existing, untouched by tasks) — parked as follow-up: run python tools/fill_missing_images.py then re-scan.
- All tasks complete → final whole-branch review.
- Final review: Ready with follow-ups (no Critical/Important in-change; no fix wave). Parked triage: About fullwidth digits = follow-up; scan missing 68 = follow-up; hero 720p ceiling must be reported to user.
- Ruling: workspace KEPT (not deleted) at .superpowers/sdd/2026-12-15-image-video-quality/ — no per-task commits exist, so reports/logs/snapshots/master here are the only record; deleting per template would destroy evidence — cost if wrong: ~15MB scratch + stale snapshots remain in an ignored dir.
- Ruling: finishing-a-development-branch skipped — no branch/commits were created (in-place working-tree change on main by ruling); nothing to merge — cost if wrong: user commits from their working tree as usual.
