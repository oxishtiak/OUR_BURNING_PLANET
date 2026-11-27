# Our Burning Planet

A 15-section, scroll-driven climate story built for a projector. Three.js globes and
scenes, animated counters, interactive sliders, a carbon calculator and a live quiz —
all driven from one data file so every number can be traced to a source.

**Stack:** Vite 5 · React 18 · Tailwind (utilities) + hand-written CSS · @react-three/fiber 8 /
drei 9 · GSAP + ScrollTrigger · Lenis · Framer Motion · react-countup · lucide-react · Zustand ·
Vitest.

---

## Open it in one click

**Double-click `Our-Burning-Planet.html`.** It is a complete, self-contained copy of the
presentation — JavaScript, CSS, fonts and Earth textures are inlined, so it works offline
from `file://` with no server, no terminal and no internet connection. Press `F` for fullscreen.

To regenerate that file after editing the source:

```bash
npm run build:standalone
```

The file is written to the project root. (It is ~3.5 MB; that is expected — it is the whole app.)

---

## Development server

```bash
npm install
npm run dev                # http://localhost:5173
npm run build              # production bundle in dist/
npm run preview            # serve dist/ at http://localhost:4173
npm test                   # 12 unit tests for the climate maths
```

Presentation-ready at **1920 × 1080**. On phones (≤ 700 px) every section switches to a
stacked, touch-friendly layout: sliders and buttons stay at least 44 px tall, charts shrink to
fit, and the Solutions carousel becomes **one spinning card at a time** (swipe or use the
prev/next arrows; tap a card to flip the Bangladesh note). The projector layout is unchanged.

**Do not open the source `index.html` directly** and do not serve the project folder with a
plain static server / Live Server: `index.html` is a Vite entry point and its JSX imports only
work through `npm run dev`, `npm run preview`, or the standalone file above. If a tab shows a
blank page, check that the Vite server is actually running and that the URL is `:5173` or
`:4173` — a stopped server or a stale `:5500` tab will fail to load.

---

## Presenter cheat-sheet

| Key | Action |
| --- | --- |
| `P` | Toggle presenter mode (HUD + section jump) |
| `→` `Space` `PageDown` | Next section |
| `←` `PageUp` | Previous section |
| `Home` / `End` | First / last section |
| `N` | Speaker notes for the current section |
| `O` | Overview grid — jump to any of the 15 sections |
| `F` | Fullscreen |
| `Esc` | Close notes or overview |
| `1`–`4` | Answer the quiz question (when the quiz is on screen) |

The HUD (bottom-left in presenter mode) shows **section number / 15**, the section
name and a running timer.

### Section map

| # | Section | What happens on screen |
| --- | --- | --- |
| 01 | Hero | Rotating Earth, title, scroll cue |
| 02 | The Only Home We Have | Four counters (people, 1 planet, 1.3 °C, 424.7 ppm) |
| 03 | The Blanket | Drag the greenhouse-gas slider 280 → 600 ppm; gas cards |
| 04 | What We Put Up There | CO₂ counter 278 → 424.7 ppm; emissions donut by sector |
| 05 | How Hot It Gets | Drag the year 1880 → 2100; three scenarios; consequences unlock |
| 06 | The Ice Remembers | Melt slider; glacier before/after divider; four ice stats |
| 07 | The Water Comes | Sea-level slider; illustrative coastline; rate facts |
| 08 | On the Frontline | Clickable Bangladesh map; flood overlay slider; 13.3 M projection |
| 09 | What We Cut Down | 3D forest — cut it down and regrow; forest stats |
| 10 | What We Throw Away | 3D reef — "clean the water" and see the debris return; path to us |
| 11 | What We Breathe | PM2.5 slider with AQI gauge; Dhaka vs WHO; skyline haze |
| 12 | What Works | Nine solution cards, flip for the Bangladesh angle; policy strip |
| 13 | Your Number | Five-step personal footprint calculator with ranked actions |
| 14 | Did It Land? | Eight-question quiz, keys 1–4, score |
| 15 | The Next 10 Years | Pledge chips (saved locally) and the closing line |

Suggested pace: ~2–3 minutes per section for a 40-minute talk; the quiz and calculator
can carry a full 10 minutes with audience participation.

---

## Where the content lives

Everything readable on screen comes from **`src/data/content.js`**:

* `sections` — order, id, label, theme (drives the progress rail and presenter nav)
* one export per section (`hero`, `intro`, `greenhouse`, `co2`, `temperature`, `ice`,
  `seaLevel`, `bangladesh`, `deforestation`, `plastic`, `air`, `solutions`,
  `calculator`, `quiz`, `pledge`) with copy, stats, speaker notes and sources
* `sources` — the 16 references rendered in the outro
* `doNotUse` — figures retired during fact-checking; do not reintroduce them

**Data rules**

1. Every number carries `value` / `unit` / `year` / `source`.
2. Ranges stay ranges (`21–24 cm`, `1–2 Mt`).
3. `approx: true` means "rounded or illustrative" and is shown on screen as `approx.`
4. Numbers that are illustrative rather than measured say so in the copy
   (sea-level slider, glacier divider, the 1 m Bangladesh exposure figures).

### Verified corrections already applied

| Claim | What is used here |
| --- | --- |
| 2024 warming | **1.55 ± 0.13 °C** for the calendar year; **~1.3 °C** long-term (WMO) |
| CO₂ | **424.7 ppm** global marine mean, Aug 2026; Mauna Loa **426.69 ppm**, Oct 2026 |
| Ocean plastic | **1–2 Mt/yr** (not the old 8–11 Mt figure) |
| Plastic lifetimes | Dropped — the "450-year bottle" figures are unsourced |
| Bangladesh vs world | **0.66 t vs 4.74 t** CO₂ per person (2025, territorial fossil) |
| Sea level | **21–24 cm** since 1880; **118 mm** since 1993; **2.0 → 4.4 mm/yr** |
| Migration | Groundswell: **143 M** across three regions; **13.3 M** in Bangladesh |
| Himalaya ice | **65 % faster** loss in the 2010s (ICIMOD) |
| Arctic sea ice | **4.60 M km²** September 2026 minimum (NSIDC) |
| Sectors | WRI / Climate Watch **2016** — the latest complete global breakdown |
| Methane | **≈80×** CO₂ over 20 years, **≈28×** over 100 years |

### Known caveats (say them on stage)

* **Dhaka PM2.5 ≈ 80 µg/m³** is an approximate annual average; rankings move year to
  year. Check the latest IQAir edition before presenting.
* **The 3 m sea-level slider is not a 2100 forecast.** IPCC AR6 projects
  0.32–1.01 m by 2100, with ~2 m in the low-likelihood high-impact tail.
* **17 % of Bangladesh's land / ~30 M people at 1 m** is a World Bank estimate from
  2000 applied to today's population — illustrative, not a prediction.
* The **glacier before/after** and the **3D scenes** are illustrations, not photographs.
* The calculator is a **teaching estimate** built from indicative factors; the
  Bangladesh / world comparison is directional, not like-for-like.

---

## Architecture

```
src/
  App.jsx                 section order + global hooks
  data/content.js         ALL copy, stats, notes, sources
  lib/climate.js          footprint, AQI, sea-level helpers (+ tests)
  lib/nav.js              scroll-to-section helpers
  store/useStore.js       Zustand: active section, presenter, notes, quiz, inputs
  hooks/                  Lenis, section tracking, presenter keys, viewport/in-view,
                          useMediaQuery (≤ 700 px phone branch)
  components/layout/      Navbar, ProgressRail, PresenterHUD, NotesPanel, Overview, Loader, Cursor
  components/ui/          SectionShell, Reveal, Range, Segmented, Stat, Parallax, CanvasBoundary
  components/three/       EarthGlobe, SeaLevelScene, ForestScene, PlasticScene
  sections/               one file per section (each has a mobile branch)
  styles/index.css        design system: tokens, layout, section styles, responsive
  styles/mobile.css       phone-only layout primitives and overrides
```

**Performance**

* One canvas per 3D section, each **lazy-loaded** (`React.lazy`) and mounted only when
  near the viewport.
* `frameloop` is parked (`never`) when a scene is off screen.
* `dpr={[1, 1.5]}` — no post-processing.
* Charts are hand-built SVG; no chart library.
* `prefers-reduced-motion` disables parallax and smooth-scroll effects.

**Accessibility**

* Semantic `<section>`s with `aria-labelledby`, real `<button>`/`<input>` controls,
  visible focus rings, a skip link, and keyboard-operable map/quiz/carousel.
* Sliders are native `input[type=range]` with labels and live readouts.
* Colour is never the only signal (values are always printed).

---

## Editing

* **Change a fact:** edit `src/data/content.js`, update `source` and `year`, and add a
  line to `doNotUse` if you are retiring an old figure.
* **Add a section:** add an entry to `sections`, create `src/sections/YourSection.jsx`
  using `<SectionShell>`, import it in `App.jsx`, and add its notes to
  `notesBySection` in `content.js`.
* **Restyle:** tokens (`--accent`, `--paper`, radii, fonts) live at the top of
  `src/styles/index.css`; theme backgrounds are keyed by `data-theme` on each section.

---

## Verification

* `npm run build` — passes (largest chunk: the lazy three.js bundle, ~817 kB / 220 kB gzip).
* `npm test` — 12/12 passing (`src/lib/climate.js`: footprint factors, AQI conversion,
  sea-level interpolation, unit sanity).
* Visual QA: every section captured at 1920 × 1080 and reviewed for overflow, contrast
  and console errors (Chrome DevTools Protocol harness in `.build/`, gitignored).
