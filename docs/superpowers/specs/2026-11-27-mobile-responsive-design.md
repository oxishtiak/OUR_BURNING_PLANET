# Mobile-responsive design for Our Burning Planet

**Date:** 2026-11-27
**Status:** Draft — awaiting approval

## Intent

The site is built as a 1920×1080 projector story. On phones it currently *almost* fits:
`body` has `overflow-x: hidden` and each `.section` clips its overflow, so the page looks
narrow enough while content is actually cut off. Measured in Chrome at 360px CSS width:

- Temperature: chart/readouts extend to x≈471 (≈111px clipped)
- Forest: canvas and controls extend to x≈583 (≈223px clipped)
- Bangladesh: map/panel extend to x≈389
- Solutions: 3D carousel cards extend to x≈435
- Intro decorative mountains extend a few pixels past the edge (decorative only)
- The closed notes panel is intentionally off-screen and is not a defect

The goal is a real phone experience, not a scaled-down projector slide. The human partner
chose **separate mobile markup per section** and left the audience question to my judgement:
this is designed for **someone browsing and interacting on a phone**, so mobile sections may
scroll as long as they need. Presenting from a phone is a non-goal.

## Goals

1. Every one of the 15 sections has a phone-specific layout with no clipped content.
2. Every interactive control (sliders, quiz answers, map regions, flip cards, pledges,
   calculator steps) is reachable and tappable with a finger — minimum 44px target where
   practical — and remains keyboard operable.
3. Text, charts, maps and canvases stay readable: no desktop layout scaled down by transform.
4. The 1920×1080 presentation layout, presenter shortcuts, data source/caveat copy and
   `prefers-reduced-motion` behaviour stay unchanged.
5. The one-click `Our-Burning-Planet.html` build keeps working after the change.
6. Mobile markup reuses the same `src/data/content.js` exports and the same local
   constants/literals as the desktop variant. No new facts or copy are hard-coded, but a
   refactor of existing desktop literals is out of scope for this change.

## Non-goals / anti-goals

- No new runtime dependencies, no TypeScript, no chart/UI framework.
- No redesign of the projector view; desktop markup should not be rewritten.
- No phone "presenter mode" redesign beyond making the existing overlays fit a phone.
- Anti-goal: hiding content on phones to make it fit. Everything stays available.

## Constraints

- Stack: Vite 5 + React 18 + the existing CSS design system in `src/styles/index.css`.
- Lazy 3D scenes and `useInView` parking must keep working.
- The standalone build inlines JS/CSS/fonts/textures; adding image assets would require
  updating `scripts/build-standalone.mjs`, so prefer CSS/SVG solutions.
- Git repo currently on branch `main`.

## Approaches considered

1. **CSS-only breakpoint pass.** Keep one markup tree per section, override grids in media
   queries. Fast and small, but the 3D carousel's fixed-width cards, the Temperature SVG's
   fixed viewBox and the Bangladesh map's absolute labels are structural problems that CSS
   alone cannot solve cleanly. Rejected: would still clip content.
2. **Scale the whole desktop section to fit the phone width with `transform: scale()`.**
   Minimal code, but text and controls become unreadably small and accessibility suffers.
   Rejected.
3. **Separate mobile markup per section (chosen).** Keep each section's state and handlers
   shared, render a dedicated phone layout when a media query matches. Gives control over
   charts, maps, canvases and controls without touching the projector layout. Costs more
   JSX, but nothing is hidden or illegible.

## Design

### Shared plumbing

- Add `src/hooks/useMediaQuery.js`: a small client-only hook backed by
  `window.matchMedia('(max-width: 700px)')`, with a change listener. Initial value is derived
  synchronously from `matchMedia` so there is no first-paint desktop flash. The 700px switch
  is deliberate: 768px is a tablet, where the existing 860/1100px CSS rules already produce a
  non-clipped layout, so it keeps the desktop markup and is checked separately in QA.
- Add a `mobile` boolean prop to `SectionShell`. It only adds the `section--mobile` class;
  the desktop markup and all copy stay identical.
- Add `src/styles/mobile.css`, imported from `src/main.jsx` **after** `index.css`, containing
  only phone styles. Prefix new classes with `m-` so they cannot affect desktop layouts.
  Reuse existing tokens (`--accent`, `--paper`, `--line`, `--radius`, `--nav-h`) and existing
  primitives (`.glass`, `.card`, `.btn`, `.chip`, `.range`, `.source`).
- In each section component, keep state/event logic where it is today, then branch:
  `if (mobile) return <SectionShell mobile …>{mobileMarkup}</SectionShell>`, otherwise return
  the current desktop tree. Derived values and handlers are shared, not duplicated.
- A `m-*` set of primitives: `.m-stack` (single-column flow), `.m-grid-2` (two-up only when
  the content is short), `.m-media` (fluid canvas/SVG frame with aspect ratio), `.m-controls`
  (full-width sliders/segmented controls), `.m-card` (padded glass surface), `.m-actions`
  (button rows that wrap).

### Per-section mobile markup

| # | Section | Mobile layout |
| --- | --- | --- |
| 01 | Hero | Plain line-broken title (no per-letter motion spans), globe canvas in a square `m-media`, meta chips wrap, docked cue button |
| 02 | Intro | Static simplified mountain layer (no GSAP parallax), four counters in a 2×2 `m-grid-2`, short lead above |
| 03 | Greenhouse | 4:3 stage full width with scaled sun/rays/blanket, slider and gas cards in a single column |
| 04 | CO₂ | Donut full width with legend below, sector notes always visible in the mobile legend (no hover-only content), emissions chart fluid |
| 05 | Temperature | Compact SVG viewBox (~360×220) with larger axis labels plus a key-year list, readout + scenario + play stacked, consequences one per row, warming stripes full width |
| 06 | Ice | Two interactive cards stacked (melt slider + before/after divider with `touch-action`), HKH stat below, four stats in 2×2 |
| 07 | Sea level | Illustrative 3D coastline in a fluid `m-media` frame, slider and the three facts stacked (no inline 3-column grid) |
| 08 | Bangladesh | Mobile-specific simplified map SVG with region dots (labels shown in the panel, not on the map), panel below, flood slider full width, duo cards stacked |
| 09 | Deforestation | 16:9 forest canvas inside `CanvasBoundary`, cut/regrow buttons below, stats 2×2 |
| 10 | Plastic | 16:9 ocean canvas inside `CanvasBoundary`, clean/reveal button below, four path steps in 2×2 |
| 11 | Air | Simplified skyline fluid, compact AQI gauge below, comparison bars in one column |
| 12 | Solutions | Keep a single-card spinner on phones (not three visible cards): one centred card at a time, swipe or the existing prev/next arrows to rotate, tap to flip for the Bangladesh example; reuse `offset`/`activeIndex`, `shift` and `flipped`; policy strip single column |
| 13 | Calculator | Five steps stacked, result card inline after the current step, next/back buttons full width |
| 14 | Quiz | One question at a time, four full-width answer buttons, smaller score ring, no confetti pieces, progress and score at top |
| 15 | Outro | Pledge chips wrap, sources list single column, closing line readable |

### Layout overlays on phones

- Navbar: keep brand and the three icon buttons; hide button text (already done at ≤860px),
  keep 44px tap targets. No separate menu — presenter/fullscreen/contents stay visible.
- Notes panel: becomes a bottom sheet with `max-height: 85svh`, full width, scrollable.
- Overview: single-column grid, full-width close button, scrollable.
- Presenter HUD: compact two-row bar; it stays hidden unless presenter mode is enabled.
- Loader: smaller orb and bar so the splash fits a phone.
- Cursor: no change — it already early-returns on coarse pointers and reduced motion.
- Progress rail stays hidden on phones (already the case at ≤860px).

### Interaction and accessibility

- Native `<input type="range">`, `<button>` and `<a>` are retained; no click-only divs.
- Each mobile chart/SVG gets `role="img"` and an `aria-label` describing the current value.
- The mobile Bangladesh map keeps real `<button>` region markers with accessible names.
- Focus-visible rings and reduced-motion rules remain in force.

### Files touched

- New: `src/hooks/useMediaQuery.js`, `src/styles/mobile.css`
- Modified: `src/main.jsx` (CSS import), `src/components/ui/SectionShell.jsx` (`mobile` prop),
  all 15 files in `src/sections/`, and `src/components/layout/{Navbar,NotesPanel,Overview,PresenterHUD}.jsx`
  for phone overlay styles (markup changes only where needed).
- Regenerated: `Our-Burning-Planet.html` via `npm run build:standalone`.
- `README.md`: short note about the phone layouts.

## Verification

1. `npm test` stays green (12 tests).
2. `npm run build` and `npm run build:standalone` both pass.
3. Browser check at **360×800, 390×844 and 768×1024** using Chrome DevTools Protocol:
   for every section, walk the DOM and assert no non-decorative, visible element has a
   bounding rect beyond the viewport; assert canvas/SVG containers fit; assert zero console
   errors. Closed panels and the custom cursor are excluded by design.
4. Exercise the interactive controls on a phone viewport (Temperature year slider, Ice melt,
   Sea level, Bangladesh regions, Forest cut/regrow, Plastic clean, Air AQI, Solutions
   one-card spinner and flip, Calculator steps, Quiz answers, Pledge chips) and confirm values
   update.
5. Re-open `Our-Burning-Planet.html` from `file://` at phone width and confirm all 15 sections
   render with no failed resource requests.

## Decisions made during review

- **Breakpoint:** 700px switches markup; 768px keeps desktop markup and relies on the existing
  860/1100px CSS rules, so both are QA targets rather than duplicates.
- **Data refactor:** out of scope. Mobile variants reuse whatever the desktop variant already
  reads; no scattered literals are moved into `content.js` in this change.
- **CO₂ sector notes:** shown inline on the phone legend instead of behind hover or tap state.
- **Solutions on phones:** the human partner wants a single spinning card, not the three-card
  3D arrangement and not a vertical list. The mobile branch therefore shows only the active
  card, with swipe/arrow navigation and the same flip behaviour.

## What is left to the builder

- Exact spacing and font sizes are the builder's call within the constraints above; follow
  the existing tokens and keep touch targets comfortable.
- Where a mobile-specific SVG is needed, reuse the data and colour helpers already defined
  in the section component rather than introducing new data files.
