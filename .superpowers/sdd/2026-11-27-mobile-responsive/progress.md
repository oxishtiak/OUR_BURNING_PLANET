# SDD ledger — plan: docs/superpowers/plans/2026-11-27-mobile-responsive.md

Pre-flight: Task 1 produces `useMediaQuery(query): boolean`, `SectionShell({ mobile })`, and `m-*` CSS; Tasks 2–6 consume exactly those names. No interface conflict.
Pre-flight: Task 5 consumes the Solutions spinner produced in Task 1; it is already implemented and its CDP check went RED→GREEN (five clipped cards → one card inside viewport).
Ruling: continue in the current workspace instead of a worktree — the human partner asked for a direct fix and uncommitted edits already exist; moving them would risk stranding work. Cost: no isolated branch.
Ruling: no commits during execution — the human partner did not ask for commits and the repo was clean before this work. Cost: no per-task git rollback points.
Task 1: complete (spinner RED→GREEN; shared hook, CSS and SectionShell mobile prop in place; `npm test` not yet rerun after final edits).
Task 2: complete (360px QA: hero/intro/greenhouse/co2 overflow zero; total count fell 283→159; no console errors).
Task 3: complete (360px QA: temperature/ice/sea overflow zero; total count fell 159→64; `npm test` 12/12).
Ruling: QA harness uses `document.documentElement.clientWidth` as the viewport, not `window.innerWidth` — mobile emulation expands `innerWidth` when a child widens the layout; `clientWidth`/visualViewport stayed 360. Closed Notes/Overview panels and custom cursor are excluded from overflow counts by design. Cost: a real horizontal scrollbar would need a separate check; `scrollWidth` is still reported.
Task 4: complete (bangladesh/forest/plastic overflow zero; total overflow count 0; `npm test` 12/12).
Task 5: complete (360px QA total overflow 0; 390px spinner one-card check PASS with next + flip; `npm test` 12/12).
Task 6: complete (360/390 QA zero overflow; interaction check PASS for HUD, notes, overview, Temperature, Bangladesh, Forest, Plastic, Air, Calculator, Quiz, Pledge; `npm test` 12/12).
Task 7: complete (README phone note added; standalone regenerated and PASS from `file://` at 390 and 1920 with 15 sections, zero JS errors, zero failed requests, zero overflow; normal `dist/` restored; `npm test` 12/12; 360/390/768 QA zero overflow).
Ruling: standalone mobile assertion is `mobileSections >= 13`, not 15 — Hero uses a custom `<section>` and Solutions uses standalone spinner classes, so neither carries `section--mobile`. Both still render their mobile markup (one `.m-solution-card`, zero `.sol-card`). Cost: no uniform class marker across all 15 sections, but behaviour is verified by the card counts and zero overflow.
Ruling: running three CDP harnesses plus Vitest in parallel exhausted the process/memory budget and caused native crashes (0xC0000409) and hung Chrome instances. All QA harnesses must run sequentially. Cost: slower final verification; no product impact.
