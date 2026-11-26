# MASTER PROMPT: Immersive 3D Parallax Environmental Website (React)

> Copy this whole file into OpenCode as the task prompt. Build in the phases listed at the end. Do not skip phases.

---

## 1. ROLE & GOAL

You are a senior creative front-end engineer (React, Three.js, GSAP, motion design).
Build a **complete, stage-ready, scroll-driven parallax website** about:

**"Our Burning Planet: Climate Change, Rising Seas & Bangladesh on the Frontline"**

The site will be **presented live on stage** to a large audience, so it must be:
- Visually stunning on a projector (big type, high contrast, cinematic motion)
- Information-rich but easy to follow (each section = one clear idea)
- Highly interactive (the presenter can click, drag, and slide things live)
- Smooth at 60fps on a normal laptop

The topic is configurable. All content lives in `src/data/content.js` so the topic can be swapped later (e.g. plastic pollution, deforestation, air quality).

---

## 2. TECH STACK (use exactly these)

| Purpose | Library |
|---|---|
| Build tool | Vite + React 18 |
| Language | JavaScript (JSX) or TypeScript, your choice, stay consistent |
| Styling | Tailwind CSS + CSS variables for theme |
| 3D | `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing` |
| Scroll animation | `gsap` + `ScrollTrigger` |
| Smooth scroll | `lenis` (sync with ScrollTrigger) |
| UI animation | `framer-motion` |
| Charts | `recharts` (or `d3`) |
| Counters | `react-countup` |
| Icons | `lucide-react` |
| Audio (optional) | `howler` |
| State | `zustand` |

Install with npm. Fonts via Google Fonts: **"Space Grotesk"** (headings), **"Inter"** (body), **"JetBrains Mono"** (numbers/data).

---

## 3. PROJECT STRUCTURE

```
src/
  main.jsx
  App.jsx
  store/useStore.js            // zustand: scroll progress, temperature slider, presenter mode, theme
  data/content.js              // ALL text, facts, numbers, sources
  hooks/
    useLenis.js
    useScrollProgress.js
    usePresenterKeys.js
  components/
    layout/ Navbar.jsx, ProgressRail.jsx, PresenterHUD.jsx, Cursor.jsx, Loader.jsx
    three/
      EarthGlobe.jsx           // hero globe
      ParticleField.jsx        // CO2 / smoke / snow particles
      OceanScene.jsx           // sea level 3D
      GlacierScene.jsx
      ForestScene.jsx
      PlasticOcean.jsx
      CityScene.jsx
    sections/
      Hero.jsx
      Intro.jsx
      GreenhouseEffect.jsx
      CO2Counter.jsx
      TemperatureTimeline.jsx
      MeltingIce.jsx
      SeaLevelRise.jsx
      BangladeshImpact.jsx
      Deforestation.jsx
      OceanPlastic.jsx
      AirQuality.jsx
      Solutions.jsx
      CarbonCalculator.jsx
      Quiz.jsx
      Pledge.jsx
      Outro.jsx
    ui/ GlassCard.jsx, StatBadge.jsx, Tooltip.jsx, Button.jsx
  styles/ index.css
```

---

## 4. DESIGN SYSTEM

**Mood:** cinematic, National-Geographic-meets-Apple-keynote. The whole page changes color as you scroll, telling a story from "healthy Earth" to "burning Earth" to "hope".

**Scroll-driven color story (CSS variables animated by GSAP):**
1. Hero / Intro: deep space navy `#050B1A` with teal/green accents `#2DD4BF`, `#22C55E`
2. Causes / CO2: smoky orange `#F97316` and dark charcoal `#111827`
3. Temperature / Ice: red-hot `#EF4444` gradient to dark maroon
4. Sea level / Bangladesh: deep ocean blue `#0EA5E9` to `#0B3B66`
5. Deforestation / Plastic: earthy brown + toxic cyan
6. Solutions: bright sunrise gradient `#FDE047` to `#34D399`
7. Outro: calm blue-green night with stars

**Style rules:**
- Glassmorphism cards (`backdrop-blur`, 1px translucent border, soft glow)
- Huge typography (clamp-based, 8-14vw for section titles), with outlined/filled text mix
- Noise/grain overlay (very subtle) for film feel
- Custom cursor (glowing dot that grows on hoverable elements)
- Every section has a big number/stat as a visual anchor
- Minimum 4.5:1 text contrast; text readable from the back of a hall (body text min 20px on desktop)

---

## 5. GLOBAL FEATURES (apply to the whole site)

1. **Loader:** animated 3D Earth + progress percent, then cinematic fade-in.
2. **Smooth scrolling** with Lenis, integrated with GSAP ScrollTrigger.
3. **Multi-layer parallax:** every section has at least 3 depth layers (background, midground, foreground) moving at different speeds. Include floating clouds, particles, mountains, and silhouettes.
4. **Side Progress Rail:** vertical dots/labels for each section, clickable, highlights the active one.
5. **Sticky Navbar:** logo, section menu, Presenter Mode toggle, Sound toggle, Fullscreen button.
6. **Scroll-linked 3D:** the hero globe rotates, tilts, and changes texture/color (blue to red-tinted) with scroll progress.
7. **Responsive:** primary target is 1920x1080 projector; must also work on laptop and mobile (reduce 3D quality on mobile).
8. **Reduced motion:** respect `prefers-reduced-motion`.
9. **Performance:** lazy-load heavy 3D scenes, use `dpr={[1, 1.5]}`, instancing for particles, `Suspense` fallbacks, pause off-screen canvases.

### PRESENTER MODE (very important for stage)
- Toggle with button or key `P`.
- **Arrow Right / Space = next section, Arrow Left = previous**, with animated snap-scroll.
- Press `F` for fullscreen, `N` to show/hide speaker notes overlay, `O` for section overview grid.
- A small **Presenter HUD** (bottom corner): current section name, timer (counts up from start), section counter (e.g. 5/15), and a collapsible speaker-notes panel.
- Hide the cursor automatically after 3 seconds of inactivity in presenter mode.
- Each section has `speakerNotes` (2-4 bullet points) in `content.js`.

---

## 6. SECTION-BY-SECTION SPEC

Each section must include: a big title, one core message, at least one interactive element, at least one animated visual, and a source line at the bottom.

### 1. HERO: "Our Burning Planet"
- Full-screen 3D Earth (`EarthGlobe`): procedural or texture-mapped, atmosphere glow shader (Fresnel), slowly rotating, stars background, subtle city lights on the night side.
- Mouse moves = globe tilts (parallax). Scroll = globe zooms out and shifts color from blue to hot orange.
- Headline animates in letter by letter. Subtitle: "One degree changes everything."
- "Scroll to begin" animated indicator.

### 2. INTRO: "The Only Home We Have"
- Animated stat grid (count-up on scroll): 8.1 billion people, 1 planet, ~1.2 C warmer than pre-industrial.
- Short narrative text with word-by-word reveal tied to scroll.
- Parallax mountains + clouds layers.

### 3. GREENHOUSE EFFECT (interactive diagram)
- Animated 2D/3D diagram: Sun rays enter, some reflect, some are absorbed, heat is trapped by greenhouse gas layer.
- **Slider: "Greenhouse gas concentration".** Increasing it thickens the gas layer, traps more rays, Earth glows hotter, and a thermometer rises.
- Show gas cards: CO2, Methane (CH4), Nitrous Oxide (N2O), Water vapor, with sources and relative warming potential (methane is far stronger than CO2 per molecule over 20 years).

### 4. CO2 COUNTER & SOURCES
- Big live-style counter: atmospheric CO2 from ~280 ppm (pre-industrial) to ~420+ ppm (today), animated.
- Interactive **donut/Sankey chart** of emission sources: energy/electricity, transport, industry, agriculture, buildings, land use. Hover shows percent + explanation.
- 3D smoke particle field rising from stylized factories (`ParticleField`).

### 5. TEMPERATURE TIMELINE (hero interaction)
- Full-width **time slider 1880 to 2100** with scenario toggle: "Low emissions / Medium / High emissions".
- As the slider moves: line chart draws, the 3D globe color-shifts through a heat map, headline stat updates ("+X C"), and a list of consequences unlocks (heatwaves, droughts, crop failure, coral death).
- Add "warming stripes" bar visual (blue to red) generated from data.

### 6. MELTING ICE
- 3D glacier/iceberg scene (`GlacierScene`): ice blocks that visibly shrink and drip as the user drags a slider or scrolls.
- Stats: Greenland and Antarctic ice loss, Arctic summer sea ice decline, mountain glacier retreat (Himalaya, which feeds the rivers of Bangladesh).
- Before/after image-style comparison slider (draggable divider) using generated SVG/gradients if no images are available.

### 7. SEA LEVEL RISE (3D)
- 3D low-poly coastal landscape (`OceanScene`) with animated water shader (waves, foam).
- **Slider: 0 m to 3 m sea level rise.** Water plane rises, buildings/trees get submerged, a label shows "affected people" estimate.
- Include thermal expansion + melting ice explanation as two animated icons.
- Facts: global sea level has risen roughly 20+ cm since 1900, and the rate is accelerating.

### 8. BANGLADESH ON THE FRONTLINE
- Interactive **SVG map of Bangladesh** with clickable regions: coastal belt, Sundarbans, Barisal/Khulna, Sylhet haor, northern drought belt, Dhaka.
- Click a region to open a glass panel with: main climate threat (cyclones, salinity intrusion, flood, drought, river erosion, heat), real example events (Cyclone Sidr 2007, Aila 2009, Amphan 2020, 2022 Sylhet floods, 2024 floods in the east), and adaptation efforts (cyclone shelters, floating gardens, salt-tolerant rice, early warning systems).
- Animated flood overlay on the map controlled by a slider.
- Key stat: the World Bank "Groundswell" estimate that Bangladesh could see up to roughly 13 million internal climate migrants by 2050 (verify and cite).
- Short section: "Why Bangladesh contributes little but suffers most" (low per-capita emissions vs high vulnerability).

### 9. DEFORESTATION
- 3D forest (`ForestScene`) using instanced trees. A "Chop" interaction (click/hold or slider) removes trees progressively and shifts the lighting from green/foggy to dry/orange; birds and fireflies disappear.
- Stats: global forest loss per year, Amazon tipping point, Sundarbans mangrove importance as a cyclone shield and carbon sink.
- Toggle: "Forest now vs forest 2050 (business as usual)".

### 10. OCEAN & PLASTIC POLLUTION
- 3D underwater scene (`PlasticOcean`): fish, jellyfish, floating plastic bags (instanced), caustics light. A "Clean up" button removes plastic and brings back color.
- Stats: ~8-11 million tonnes of plastic enter oceans each year (cite), microplastics in food and water, coral bleaching, ocean acidification.
- Animated "plastic decomposition timeline" (bottle 450 years, bag 20 years, fishing line 600 years, etc.; verify values and mark as estimates).

### 11. AIR QUALITY (Dhaka focus)
- Animated AQI gauge and a stylized Dhaka skyline (`CityScene`) where haze density follows an AQI slider (Good to Hazardous).
- Facts: PM2.5, health effects, Dhaka's frequent ranking among the most polluted cities, brick kilns, vehicles, construction dust.
- Mini bar chart comparing PM2.5 with WHO guideline.

### 12. SOLUTIONS & HOPE
- Mood shift to bright/sunrise palette.
- Interactive **solution cards in a 3D carousel** (drag to rotate): solar, wind, hydro, nuclear, energy efficiency, electric transport, reforestation and mangrove restoration, sustainable agriculture, circular economy.
- Each card flips to show impact (potential CO2 reduction, cost trend, Bangladesh example such as solar home systems, rooftop solar, and mangrove plantation).
- Animated chart: falling cost of solar and wind over the last decade.
- Policy strip: Paris Agreement 1.5 C goal, net zero targets, COP summits, Bangladesh Delta Plan 2100.

### 13. PERSONAL CARBON CALCULATOR
- Multi-step interactive calculator: transport, electricity, diet, shopping, waste (simple sliders and choice chips).
- Output: animated footprint gauge in tonnes CO2/year, compared with the Bangladesh average and the world average, plus a ranked list of the top 3 actions to cut it.
- Show "equivalent trees needed" as a fun visual.

### 14. QUIZ (audience participation)
- 8-10 question quiz with animated feedback, score ring, fun facts after each answer.
- **Stage mode:** big buttons (A/B/C/D), keyboard 1-4 to answer, a reveal animation with confetti for correct answers.

### 15. PLEDGE & OUTRO: "The Next 10 Years Decide"
- Interactive pledge wall: user picks pledges (use less plastic, plant a tree, save energy, etc.); each pledge adds a glowing star/tree to a 3D scene (stored in zustand/localStorage).
- Final cinematic: globe returns to blue-green, text "There is no Planet B." with credits, sources list, team/presenter name placeholder, and a "Thank you / Q&A" screen.

---

## 7. DATA & SOURCES RULES

- Put every number in `content.js` with `value`, `unit`, `year`, and `source` fields.
- Prefer these sources: IPCC AR6, NASA GISS, NOAA, WMO, Global Carbon Project, World Bank, UNEP, WHO, IQAir, Our World in Data, BBS/Bangladesh Ministry of Environment.
- Where an exact value is uncertain, round it, mark it `approx: true`, and add a `// TODO verify` comment. Do not invent precise statistics.
- Show a small "Source: ..." footer on each section, and a full **Sources & References** list in the outro.

---

## 8. 3D & ANIMATION DETAILS

- Globe: custom shader atmosphere, night-lights texture (procedural fallback if no texture), cloud layer rotating at a different speed.
- Post-processing: subtle Bloom + Vignette (only on desktop).
- Use `useFrame` for ambient animation; use GSAP ScrollTrigger `scrub` for scroll-linked camera and object changes.
- Page transitions between sections: use pinned sections (`pin: true`) for the key interactive ones (Temperature, Sea Level, Deforestation) so the presenter can play with sliders without scrolling away.
- Add micro-interactions: magnetic buttons, hover tilt on cards, ripple on click, animated underline on links.
- Optional ambient audio (wind, ocean, soft music) with a mute toggle and fade between sections.

---

## 9. ACCESSIBILITY & QUALITY

- Semantic HTML, `aria-label` on interactive controls, visible focus rings.
- Keyboard-operable sliders and quiz.
- Alt text/labels for visual stats.
- No console errors or warnings, ESLint clean, no unused dependencies.
- Lighthouse performance target: 80+ on desktop (3D heavy page, so be reasonable).

---

## 10. BUILD PHASES (follow in order, and show me the result after each phase)

1. **Setup:** Vite + React + Tailwind + all libraries, folder structure, theme variables, fonts, `content.js` skeleton.
2. **Core engine:** Lenis + GSAP ScrollTrigger sync, Navbar, ProgressRail, Cursor, Loader, zustand store.
3. **Hero + Intro** with the 3D globe and parallax layers.
4. **Sections 3-5:** Greenhouse, CO2, Temperature timeline.
5. **Sections 6-8:** Ice, Sea level (3D), Bangladesh map.
6. **Sections 9-11:** Deforestation, Plastic ocean, Air quality.
7. **Sections 12-15:** Solutions, Calculator, Quiz, Pledge, Outro.
8. **Presenter Mode:** keyboard control, HUD, speaker notes, overview grid, fullscreen.
9. **Polish:** performance pass, mobile fallback, accessibility, sources, bug fixing.
10. **Final:** `README.md` with run/build instructions, how to change the topic via `content.js`, and a presenter cheat-sheet (keyboard shortcuts).

After each phase, run `npm run dev` and `npm run build` and fix all errors before continuing.

---

## 11. ACCEPTANCE CHECKLIST

- [ ] 15 sections, all with parallax depth layers and scroll-triggered animation
- [ ] At least 6 distinct 3D scenes (globe, particles, glacier, ocean, forest, underwater/city)
- [ ] At least 8 interactive controls (sliders, toggles, clickable map, calculator, quiz, etc.)
- [ ] Page color story changes from blue to red to blue/green with scroll
- [ ] Presenter Mode fully works (keys, HUD, notes, timer, overview)
- [ ] All data has sources and is configurable in `content.js`
- [ ] Runs smoothly at 1080p, mobile has a lighter fallback
- [ ] `npm run build` succeeds with no errors
- [ ] README with the presenter cheat-sheet included

**Start now with Phase 1. Ask me only if something is truly blocking; otherwise make a sensible decision and continue.**
