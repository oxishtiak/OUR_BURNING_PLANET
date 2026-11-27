# Mobile Responsive Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give all 15 climate-story sections usable, non-clipping phone layouts while leaving the 1080p projector layout unchanged.

**Architecture:** Keep state and handlers shared in each section; add a `useMediaQuery('(max-width: 700px)')` branch that returns dedicated mobile markup through `SectionShell`. Put all phone-only styling in `src/styles/mobile.css`, imported after `index.css`. 768px keeps desktop markup and relies on the existing 860/1100px rules.

**Tech Stack:** Vite 5, React 18, Tailwind/custom CSS, GSAP/ScrollTrigger, Lenis, Framer Motion, r3f/drei, Zustand, lucide-react, JS/JSX only.

**Spec:** `docs/superpowers/specs/2026-11-27-mobile-responsive-design.md`

**Execution:** Native, in this session, as requested by the human partner.

## Global Constraints

- No new runtime dependencies, no TypeScript, no chart/UI framework.
- Keep all existing state/store selectors, data imports and presenter keyboard behaviour.
- Copy and numbers come from `src/data/content.js` or existing local constants/literals; do not introduce new facts.
- Do not alter desktop markup or 1080p presentation styling.
- Minimum practical touch target 44px; native `<button>`, `<a>` and `<input type="range">` only.
- Every mobile chart/SVG gets `role="img"` and an `aria-label` describing its current value.
- Respect `prefers-reduced-motion`; keep `CanvasBoundary` and lazy 3D mounting.
- Keep `npm test` green (12 tests) and `npm run build` green with `$env:NODE_OPTIONS="--max-old-space-size=4096"`.
- Regenerate `Our-Burning-Planet.html` with `npm run build:standalone`, then restore `dist/` with `npm run build`.
- Do not commit unless the human partner asks.

## Review Focus

- **Phone clipping hidden by `overflow: hidden`:** QA must measure element `getBoundingClientRect()` at 360/390/768px, not just `scrollWidth`; every task's browser check asserts no visible content crosses the viewport.
- **Interactive controls on touch:** QA must click/drag the mobile variants of sliders, map regions, flip cards, quiz answers, calculator chips and pledge chips; each owning task checks that store/UI state changes.
- **Lazy 3D canvases at phone widths:** Hero, Greenhouse, SeaLevel, Deforestation and Plastic checks assert a canvas mounts inside its frame without horizontal overflow and that `CanvasBoundary` still wraps it.
- **Overlay chrome on phones:** Notes bottom sheet, Overview grid and Presenter HUD checks assert they stay within the viewport when open; closed Notes panel is excluded by design.
- **Standalone `file://` build:** final check opens `Our-Burning-Planet.html` from disk and asserts 15 sections, zero failed requests and zero JS errors.

---

### Task 1: Shared plumbing and QA harness

**Files:**
- Create: `src/hooks/useMediaQuery.js`
- Create: `src/styles/mobile.css`
- Modify: `src/main.jsx`
- Modify: `src/components/ui/SectionShell.jsx`
- Modify/create temp QA harness: `C:\Users\sabbi\AppData\Local\Temp\opencode\mobile-check.mjs`, `...\spinner-check.mjs`

**Interfaces:**
- Consumes: existing `section`, `.section__inner`, design tokens from `src/styles/index.css`.
- Produces: `useMediaQuery(query): boolean`; `SectionShell({ mobile?: boolean, ...existingProps })` adds `section--mobile` to the `<section>` class; reusable `m-*` CSS primitives.

- [ ] **Step 1: Write the failing QA assertions**

Extend the temp CDP harness so it reports, per section id, `overflowCount` and `maxRight` using visible element bounds at 360, 390 and 768px. Exclude the closed `.panel`, `.cursor`, `.layer` and decorative SVG layers. Add a spinner assertion: at 390px `#solutions` has exactly one `.m-solution-card`, its rect is inside `[0, vw]`, next changes the card title, and clicking the card sets `is-flipped`.

- [ ] **Step 2: Run QA to verify it fails**

Run: `node C:\Users\sabbi\AppData\Local\Temp\opencode\mobile-check.mjs 360 800 http://localhost:5173/ ...\shots\mobile-360.png` and `node ...\spinner-check.mjs http://localhost:5173/#solutions 390`
Expected: FAIL before the branch exists — temperature/forest/bangladesh/solutions overflow counts above zero and spinner check reports five visible cards.

- [ ] **Step 3: Implement shared plumbing**

Create `useMediaQuery` with synchronous `matchMedia` initial state and change listener; import `mobile.css` after `index.css`; add the `mobile` prop to `SectionShell`; add base `m-*` primitives in `mobile.css` (`.m-stack`, `.m-grid-2`, `.m-media`, `.m-card`, `.m-controls`, `.m-actions`, Solutions spinner classes).

- [ ] **Step 4: Run QA to verify the spinner and plumbing**

Run the two commands from Step 2.
Expected: spinner-check PASS; overflow counts still fail for the sections not yet converted.

- [ ] **Step 5: Run unit tests**

Run: `npm test`
Expected: 12 tests pass.

### Task 2: Sections 01–04 (Hero, Intro, Greenhouse, CO₂)

**Files:**
- Modify: `src/sections/Hero.jsx`, `src/sections/Intro.jsx`, `src/sections/Greenhouse.jsx`, `src/sections/CO2.jsx`
- Modify: `src/styles/mobile.css`

**Interfaces:**
- Consumes: `useMediaQuery`, `SectionShell({ mobile })`, `m-*` primitives, existing store selectors `booted`, `greenhouse/setGas`.
- Produces: mobile branches for the first four sections; no new shared API.

- [ ] **Step 1: Write the failing QA assertions**

In the temp harness, assert for section ids `hero`, `intro`, `greenhouse` and `co2`: `overflowCount === 0` at 360 and 390px; Hero has a canvas inside its frame; CO₂ legend exposes all sector notes inline.

- [ ] **Step 2: Run QA to verify it fails**

Run the 360px harness command from Task 1.
Expected: FAIL on `co2` and any decorative `intro` bounds; note baseline.

- [ ] **Step 3: Implement mobile markup**

For each section, return a mobile `SectionShell` before the desktop return: Hero uses plain title text, wrapping meta chips, a docked cue and square globe frame; Intro drops parallax layers and uses a 2×2 stat grid; Greenhouse uses a fluid 4:3 stage with full-width slider and stacked gas cards; CO₂ uses a fluid donut, tap/always-visible sector notes and fluid emissions chart. Reuse existing data and handlers.

- [ ] **Step 4: Run QA to verify it passes**

Run the harness at 360 and 390px.
Expected: the four section ids report zero overflow; no console errors.

- [ ] **Step 5: Run unit tests**

Run: `npm test`
Expected: 12 tests pass.

### Task 3: Sections 05–07 (Temperature, Ice, Sea level)

**Files:**
- Modify: `src/sections/Temperature.jsx`, `src/sections/Ice.jsx`, `src/sections/SeaLevel.jsx`
- Modify: `src/styles/mobile.css`

**Interfaces:**
- Consumes: `useMediaQuery`, shared `year/scenario/playing`, `melt/reveal` and pointer handlers, `seaLevel/setSeaLevel`, `seaLevelExposure`.
- Produces: mobile chart/list and stacked media layouts.

- [ ] **Step 1: Write the failing QA assertions**

Assert `temperature`, `ice` and `sea-level` have `overflowCount === 0` at 360/390px; Temperature year slider and play button change the readout; Ice before/after pointer moves change reveal; Sea level slider changes the exposure text. Use section ids from `src/data/content.js`.

- [ ] **Step 2: Run QA to verify it fails**

Run the 360px harness.
Expected: FAIL — temperature about 80 overflowing elements, ice/sea-level media frames clipped.

- [ ] **Step 3: Implement mobile markup**

Temperature: compact SVG viewBox around 360×220 with readable labels plus a key-year list; stack readout, scenario control, play button and consequences. Ice: stack melt slider, compare divider and HKH stat; keep pointer handlers and `touch-action`. Sea level: fluid lazy canvas frame, full-width slider, three stacked facts with no inline 3-column grid.

- [ ] **Step 4: Run QA to verify it passes**

Run the harness at 360 and 390px.
Expected: the three section ids report zero overflow; interactions change state.

- [ ] **Step 5: Run unit tests**

Run: `npm test`
Expected: 12 tests pass.

### Task 4: Sections 08–10 (Bangladesh, Deforestation, Plastic)

**Files:**
- Modify: `src/sections/Bangladesh.jsx`, `src/sections/Deforestation.jsx`, `src/sections/Plastic.jsx`
- Modify: `src/styles/mobile.css`

**Interfaces:**
- Consumes: `useMediaQuery`, shared `selected/flood`, `forestCut/setForestCut`, `cleaned/setCleaned`, lazy 3D refs and `CanvasBoundary`.
- Produces: mobile map buttons and stacked media/stat layouts.

- [ ] **Step 1: Write the failing QA assertions**

Assert `bangladesh`, `forest` and `plastic` have `overflowCount === 0` at 360/390px; Bangladesh region buttons update the panel; flood slider updates the bar; forest cut/regrow buttons change the state; plastic clean button toggles; forest/plastic canvases mount inside their frames.

- [ ] **Step 2: Run QA to verify it fails**

Run the 360px harness.
Expected: FAIL — forest right edge about 583, Bangladesh about 389, Plastic stats clipped.

- [ ] **Step 3: Implement mobile markup**

Bangladesh: simplified map SVG with real `<button>` region markers, labels shown in the panel, flood slider full width, duo cards stacked. Deforestation/Plastic: 16:9 `CanvasBoundary` frame, controls below, stats in 2×2 or single column, no fixed inline grid.

- [ ] **Step 4: Run QA to verify it passes**

Run the harness at 360 and 390px.
Expected: the three section ids report zero overflow; interactions update state.

- [ ] **Step 5: Run unit tests**

Run: `npm test`
Expected: 12 tests pass.

### Task 5: Sections 11–13 (Air, Solutions, Calculator)

**Files:**
- Modify: `src/sections/Air.jsx`, `src/sections/Solutions.jsx`, `src/sections/Calculator.jsx`
- Modify: `src/styles/mobile.css`

**Interfaces:**
- Consumes: `useMediaQuery`, shared `aqi/setAqi`, calculator `calcInput/calcStep`, existing Solutions `offset/activeIndex/shift/flipped` and mobile spinner from Task 1.
- Produces: Air mobile branch; verified Solutions spinner; Calculator mobile branch.

- [ ] **Step 1: Write the failing QA assertions**

Assert `air`, `solutions` and `calculator` have `overflowCount === 0` at 360/390px; Air slider changes gauge/bar; Solutions spinner check passes (one card, in viewport, next changes card, flip works); Calculator next/back and answer chips change step/result.

- [ ] **Step 2: Run QA to verify it fails**

Run the harness and `spinner-check.mjs` at 390px.
Expected: Air/Calculator FAIL; spinner check should already PASS from Task 1 (baseline note).

- [ ] **Step 3: Implement mobile markup**

Air: simplified skyline, compact gauge, one-column comparison bars. Solutions: keep the one-card spinner already implemented; verify no `.sol-card` elements render at ≤700px. Calculator: steps stacked, result inline after the current step, full-width next/back buttons.

- [ ] **Step 4: Run QA to verify it passes**

Run both checks at 360 and 390px.
Expected: three section ids zero overflow; spinner PASS; interactions update state.

- [ ] **Step 5: Run unit tests**

Run: `npm test`
Expected: 12 tests pass.

### Task 6: Sections 14–15 and overlay chrome

**Files:**
- Modify: `src/sections/Quiz.jsx`, `src/sections/Outro.jsx`
- Modify: `src/components/layout/Navbar.jsx`, `src/components/layout/NotesPanel.jsx`, `src/components/layout/Overview.jsx`, `src/components/layout/PresenterHUD.jsx`, `src/components/layout/Loader.jsx`
- Modify: `src/styles/mobile.css`

**Interfaces:**
- Consumes: `useMediaQuery`, quiz store selectors, pledge store selectors, overlay store flags.
- Produces: phone layouts for Quiz, Outro and chrome overlays.

- [ ] **Step 1: Write the failing QA assertions**

Assert `quiz` and `outro` have `overflowCount === 0` at 360/390px; open Notes panel is a bottom sheet within viewport; open Overview grid fits viewport; Presenter HUD fits viewport; Quiz answers and pledge chips update state.

- [ ] **Step 2: Run QA to verify it fails**

Run the harness at 360px.
Expected: FAIL on quiz/outro and overlay bounds.

- [ ] **Step 3: Implement mobile markup and overlay styles**

Quiz: one question at a time, four full-width answers, smaller score ring, no confetti pieces. Outro: wrapped pledge chips, single-column sources. Navbar keeps icon buttons at 44px; Notes becomes bottom sheet `max-height: 85svh`; Overview single-column scrollable; HUD compact two-row; Loader orb/bar smaller.

- [ ] **Step 4: Run QA to verify it passes**

Run the harness at 360 and 390px with Notes, Overview and presenter mode toggled.
Expected: all 15 section ids zero overflow; overlays inside viewport; controls update state.

- [ ] **Step 5: Run unit tests**

Run: `npm test`
Expected: 12 tests pass.

### Task 7: 768px regression, build artifacts and docs

**Files:**
- Modify: `README.md`
- Regenerate: `Our-Burning-Planet.html`, `dist/`

**Interfaces:**
- Consumes: completed mobile branches and `mobile.css`.
- Produces: verified projector/tablet/phone deliverables.

- [ ] **Step 1: Write the failing QA assertions**

Assert at 768×1024 that no section id has `overflowCount > 0`, using desktop markup (no `.m-solution-card` at 768px). Assert standalone file from `file://` has 15 sections, zero failed resource requests and zero JS errors.

- [ ] **Step 2: Run QA to verify it fails**

Run the harness at 768px and open the current standalone file from `file://`.
Expected: FAIL until the new CSS is bundled into the standalone file.

- [ ] **Step 3: Regenerate artifacts and update docs**

Run `$env:NODE_OPTIONS="--max-old-space-size=4096"; npm run build:standalone`, verify the standalone file from `file://`, then run the same prefixed `npm run build` to restore the normal `dist/`. Add a short README note about phone layouts and the one-card Solutions spinner.

- [ ] **Step 4: Run final verification**

Run: `npm test`, the 360/390/768 harnesses, and the standalone `file://` check.
Expected: 12 tests pass; all viewports zero real overflow; standalone has no errors or failed requests.

- [ ] **Step 5: Report completion**

Summarize changed files, verified viewport widths and the regenerated standalone file. Do not commit.
