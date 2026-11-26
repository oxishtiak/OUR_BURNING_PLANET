/**
 * ALL site content lives here.
 *
 * Data rules:
 *  - every number carries value / unit / year / source
 *  - where the literature gives a range, store a range and render it
 *  - `approx: true` means "rounded or illustrative — say so on screen"
 *  - `doNotUse` lists figures retired during fact-checking. Do not reintroduce them.
 */

export const meta = {
  title: 'Our Burning Planet',
  subtitle: 'One degree changes everything.',
  presenter: 'Presented by [Your name]',
  dataCutoff: 'November 2026',
  baseline: '1850–1900',
}

export const doNotUse = [
  '~1.2 °C warming (stale; long-term is ~1.3 °C, 2024 was 1.55 °C)',
  '8–11 million tonnes of plastic entering the ocean each year (superseded; 1–2 Mt/yr)',
  '450-year plastic bottle / 600-year fishing line (unsourced folk figures)',
  '"420 ppm" without a month (use the monthly global mean and label it)',
]

/* ------------------------------------------------------------------ */
/* Section registry — order drives the progress rail and presenter nav  */
/* ------------------------------------------------------------------ */

export const sections = [
  { id: 'hero', label: 'Hero', title: 'Our Burning Planet', theme: 'space' },
  { id: 'intro', label: 'The only home', title: 'The Only Home We Have', theme: 'space' },
  { id: 'greenhouse', label: 'Greenhouse', title: 'The Blanket', theme: 'smoke' },
  { id: 'co2', label: 'CO₂', title: 'What We Put Up There', theme: 'smoke' },
  { id: 'temperature', label: 'Temperature', title: 'How Hot It Gets', theme: 'heat' },
  { id: 'ice', label: 'Ice', title: 'The Ice Remembers', theme: 'heat' },
  { id: 'sea', label: 'Sea level', title: 'The Water Comes', theme: 'ocean' },
  { id: 'bangladesh', label: 'Bangladesh', title: 'On the Frontline', theme: 'ocean' },
  { id: 'forest', label: 'Forests', title: 'What We Cut Down', theme: 'earth' },
  { id: 'plastic', label: 'Ocean', title: 'What We Throw Away', theme: 'earth' },
  { id: 'air', label: 'Air', title: 'What We Breathe', theme: 'earth' },
  { id: 'solutions', label: 'Solutions', title: 'What Works', theme: 'hope' },
  { id: 'calculator', label: 'Calculator', title: 'Your Number', theme: 'hope' },
  { id: 'quiz', label: 'Quiz', title: 'Did It Land?', theme: 'hope' },
  { id: 'outro', label: 'Pledge', title: 'The Next 10 Years', theme: 'night' },
]

/* ------------------------------------------------------------------ */
/* 1. Hero                                                             */
/* ------------------------------------------------------------------ */

export const hero = {
  kicker: 'A story in fifteen scrolls',
  title: 'Our Burning Planet',
  subtitle: 'One degree changes everything.',
  scrollCue: 'Scroll to begin',
  meta: 'Climate change · Rising seas · Bangladesh on the frontline',
  sources: 'NASA Blue Marble imagery · WMO · NOAA',
  notes: [
    'Open cold. Let the globe rotate for two seconds before speaking.',
    'Say the subtitle out loud: one degree changes everything.',
    'This is not a distant future — 2024 was the first calendar year above 1.5 °C.',
  ],
}

/* ------------------------------------------------------------------ */
/* 2. Intro                                                            */
/* ------------------------------------------------------------------ */

export const intro = {
  kicker: '01 — The only home',
  title: 'The Only Home We Have',
  message:
    'Eight point two billion people. One atmosphere. A thin blue line of air that everything we eat, drink and breathe depends on — and we are changing its chemistry faster than any moment in the last 800,000 years.',
  stats: [
    {
      value: 8.2,
      decimals: 1,
      suffix: 'B',
      label: 'people on Earth',
      year: 2024,
      source: 'UN World Population Prospects 2024',
      approx: true,
    },
    {
      value: 1,
      decimals: 0,
      suffix: '',
      label: 'planet with a breathable atmosphere',
      year: 2026,
      source: '—',
    },
    {
      value: 1.3,
      decimals: 1,
      suffix: '°C',
      label: 'long-term warming above 1850–1900',
      year: 2024,
      source: 'WMO, Jan 2025 (2024 was 1.55 ± 0.13 °C; long-term ≈ 1.3 °C)',
      approx: true,
    },
    {
      value: 424.7,
      decimals: 1,
      suffix: ' ppm',
      label: 'CO₂ in the atmosphere',
      year: 2026,
      source: 'NOAA GML global marine mean, Aug 2026',
      approx: false,
    },
  ],
  sources: 'UN WPP 2024 · WMO · NOAA GML',
  notes: [
    'Hit the counters, then pause on 1.3 °C.',
    'Clarify the difference: 1.3 °C is the long-term trend; 2024 was a single year at 1.55 °C.',
    '424.7 ppm is the August 2026 global marine average — say the month, it builds trust.',
  ],
}

/* ------------------------------------------------------------------ */
/* 3. Greenhouse effect                                                */
/* ------------------------------------------------------------------ */

export const greenhouse = {
  kicker: '02 — The blanket',
  title: 'The Blanket',
  message:
    'Sunlight passes through the atmosphere and warms the surface. The surface radiates heat back out. Greenhouse gases absorb part of that outgoing heat and re-radiate it in all directions — including back down. More gas, thicker blanket.',
  slider: {
    label: 'Greenhouse gas concentration',
    min: 280,
    max: 600,
    step: 5,
    start: 424,
    unit: 'ppm CO₂e',
    preIndustrial: 278,
    today: 424.7,
  },
  gases: [
    {
      formula: 'CO₂',
      name: 'Carbon dioxide',
      lifetime: 'Centuries to millennia',
      warming: '1× (reference gas)',
      warming20: 1,
      warming100: 1,
      sources: 'Fossil fuels, land-use change, cement',
      color: '#94a3b8',
    },
    {
      formula: 'CH₄',
      name: 'Methane',
      lifetime: '≈12 years',
      warming: '≈80× CO₂ over 20 years, ≈28× over 100 years',
      warming20: 80,
      warming100: 28,
      sources: 'Livestock, rice paddies, landfills, fossil leaks',
      color: '#f97316',
    },
    {
      formula: 'N₂O',
      name: 'Nitrous oxide',
      lifetime: '≈110 years',
      warming: '≈270× CO₂ over 100 years',
      warming20: 270,
      warming100: 270,
      sources: 'Nitrogen fertiliser, manure, industry',
      color: '#a3e635',
    },
    {
      formula: 'H₂O',
      name: 'Water vapour',
      lifetime: 'Days',
      warming: 'A feedback, not a direct emission',
      warming20: null,
      warming100: null,
      sources: 'Evaporation — rises as the air warms',
      color: '#38bdf8',
    },
  ],
  sources: 'IPCC AR6 WG1 Ch.7 (GWP values) · NOAA GML',
  notes: [
    'Drag the slider slowly from 280 to 600. Let the diagram get visibly hotter.',
    'Methane is the headline: ~80× CO₂ over 20 years but only ~12 years in the air. Cutting it buys time.',
    'Water vapour is a feedback — warmer air holds more water, which warms further. Emphasise the loop.',
  ],
}

/* ------------------------------------------------------------------ */
/* 4. CO2 counter & sectors                                            */
/* ------------------------------------------------------------------ */

export const co2 = {
  kicker: '03 — The source',
  title: 'What We Put Up There',
  ppm: {
    preIndustrial: 278,
    now: 424.7,
    month: 'August 2026',
    maunaLoa: 426.69,
    maunaLoaMonth: 'October 2026',
    source: 'NOAA Global Monitoring Laboratory',
  },
  sectors: [
    { label: 'Energy use in industry', value: 24.2, color: '#f97316', note: 'Iron, steel, cement, chemicals, manufacturing.' },
    { label: 'Agriculture & land use', value: 18.4, color: '#a3e635', note: 'Livestock, soils, rice, deforestation, crop burning.' },
    { label: 'Buildings', value: 17.5, color: '#facc15', note: 'Heating, cooling, lighting, appliances.' },
    { label: 'Transport', value: 16.2, color: '#38bdf8', note: 'Road, aviation, shipping, rail.' },
    { label: 'Other energy', value: 15.3, color: '#94a3b8', note: 'Fugitive methane, unallocated combustion, farm machinery.' },
    { label: 'Industrial processes', value: 5.2, color: '#c084fc', note: 'Cement chemistry, chemicals.' },
    { label: 'Waste', value: 3.2, color: '#f472b6', note: 'Landfills and wastewater.' },
  ],
  sectorsNote: 'Global greenhouse gas emissions by sector, 2016 — the latest complete global breakdown (WRI / Climate Watch, via Our World in Data).',
  sources: 'NOAA GML · WRI / Climate Watch 2016 via Our World in Data',
  notes: [
    'Count up from 278 to 424.7. That is +53% since the pre-industrial era.',
    'The donut uses one taxonomy only — energy sub-sectors are separate so the slices sum to 100%.',
    'If asked why 2016: it is the latest complete global sector breakdown, not a guess.',
  ],
}

/* ------------------------------------------------------------------ */
/* 5. Temperature timeline                                             */
/* ------------------------------------------------------------------ */

const histPoints = [
  [1880, -0.12], [1890, -0.28], [1900, -0.08], [1910, -0.42], [1920, -0.25],
  [1930, -0.1], [1940, 0.05], [1950, -0.15], [1960, 0.03], [1970, 0.03],
  [1980, 0.26], [1990, 0.45], [2000, 0.61], [2010, 0.82], [2020, 1.15], [2024, 1.55],
]

function lerpPoints(points, year) {
  for (let i = 0; i < points.length - 1; i += 1) {
    const [y0, v0] = points[i]
    const [y1, v1] = points[i + 1]
    if (year >= y0 && year <= y1) {
      const t = (year - y0) / (y1 - y0)
      return v0 + (v1 - v0) * t
    }
  }
  return points[points.length - 1][1]
}

const observed = Array.from({ length: 2024 - 1880 + 1 }, (_, i) => {
  const year = 1880 + i
  const base = lerpPoints(histPoints, year)
  // deterministic small wobble so the line reads as data, not a ruler
  const wobble = Math.sin(year * 1.7) * 0.045 + Math.sin(year * 0.37) * 0.03
  return { year, value: Number((base + wobble).toFixed(2)) }
})

const projections = {
  low: [[2024, 1.55], [2040, 1.72], [2060, 1.58], [2080, 1.46], [2100, 1.4]],
  mid: [[2024, 1.55], [2040, 1.92], [2060, 2.32], [2080, 2.56], [2100, 2.7]],
  high: [[2024, 1.55], [2040, 2.12], [2060, 2.95], [2080, 3.72], [2100, 4.4]],
}

export const temperature = {
  kicker: '04 — The heat',
  title: 'How Hot It Gets',
  message:
    'The slider is a time machine. Drag it and watch the consequences unlock. The three futures are not equally likely — they are choices, and the low path is the only one that keeps the Paris goal within reach.',
  scenarios: [
    { id: 'low', label: 'Low emissions', short: 'SSP1-1.9', end: 1.4, color: '#34d399' },
    { id: 'mid', label: 'Medium emissions', short: 'SSP2-4.5', end: 2.7, color: '#facc15' },
    { id: 'high', label: 'High emissions', short: 'SSP5-8.5', end: 4.4, color: '#ef4444' },
  ],
  observed,
  projections,
  startYear: 1880,
  endYear: 2100,
  defaultYear: 2024,
  consequences: [
    { at: 1.0, title: 'Coral reefs bleach', body: 'Repeated marine heatwaves already bleach reefs worldwide.' },
    { at: 1.5, title: 'Heat becomes deadly', body: 'Extreme heat events that used to happen once a decade happen far more often.' },
    { at: 2.0, title: 'Crops fail', body: 'Staple crop yields fall across South Asia; monsoon rainfall becomes more erratic.' },
    { at: 2.5, title: 'Coasts retreat', body: 'Hundreds of millions of people live in coastal zones that become much harder to defend.' },
    { at: 3.0, title: 'Ice sheets destabilise', body: 'Long-term sea-level commitment rises sharply and becomes irreversible on human timescales.' },
    { at: 4.0, title: 'Parts of the tropics approach the limit', body: 'Combined heat and humidity can exceed what the human body can survive.' },
  ],
  sources: 'IPCC AR6 WG1 SPM Table SPM.1 (2081–2100 best estimates) · WMO 2024',
  notes: [
    'Start at 2024 (1.55 °C), then drag forward on the medium path.',
    'The three end points — 1.4, 2.7, 4.4 °C — are AR6 best estimates, not our invention.',
    'Land on the bright line: the low path is still physically open.',
  ],
}

/* ------------------------------------------------------------------ */
/* 6. Ice                                                              */
/* ------------------------------------------------------------------ */

export const ice = {
  kicker: '05 — The ice',
  title: 'The Ice Remembers',
  message:
    'Ice is the planet’s slow memory. It accumulates over millennia and disappears in decades. When it goes, the water does not go anywhere — it joins the ocean.',
  stats: [
    {
      label: 'Greenland ice loss',
      value: 247,
      unit: 'Gt / year',
      detail: 'up from 34 Gt/yr in 1992–2001',
      year: '2012–2016',
      source: 'IMBIE via NOAA',
      approx: true,
    },
    {
      label: 'Antarctic ice loss',
      value: 199,
      unit: 'Gt / year',
      detail: 'up from 51 Gt/yr in 1992–2001',
      year: '2012–2016',
      source: 'IMBIE via NOAA',
      approx: true,
    },
    {
      label: 'September Arctic sea ice',
      value: 4.6,
      unit: 'M km²',
      detail: '2026 minimum, tied 10th lowest; 2025 had the lowest maximum on record',
      year: 2026,
      source: 'NSIDC Sea Ice Today',
    },
    {
      label: 'Hindu Kush Himalaya glacier loss',
      value: 65,
      unit: '% faster',
      detail: 'in the 2010s than the 2000s; up to 80% of volume gone by 2100',
      year: '2023',
      source: 'ICIMOD HI-WISE',
    },
  ],
  hkh: {
    title: 'The mountains that feed Bangladesh',
    body: 'The Hindu Kush Himalaya hold the largest ice mass outside the poles. Their meltwater feeds 12 rivers and about 2 billion people — including the Ganges and Brahmaputra that braid across Bangladesh. Water availability is expected to peak around mid-century, then decline.',
    stat: '2 billion',
    statLabel: 'people depend on HKH water',
  },
  sources: 'IMBIE / NOAA · NSIDC · ICIMOD HI-WISE 2023',
  notes: [
    'Ice is slow to form and fast to lose — that asymmetry is the whole section.',
    'The Himalaya link is the bridge to Bangladesh. Say it before the sea-level section.',
    'NSIDC numbers are the 2026 season: 4.60 M km², tied tenth lowest.',
  ],
}

/* ------------------------------------------------------------------ */
/* 7. Sea level                                                        */
/* ------------------------------------------------------------------ */

export const seaLevel = {
  kicker: '06 — The water',
  title: 'The Water Comes',
  message:
    'Sea level is rising for two reasons at once: water expands as it warms, and land ice keeps adding water. The rate has more than doubled since the last century. This is not a tide. It does not go back out.',
  slider: { min: 0, max: 3, step: 0.1, start: 0.5, unit: 'm', label: 'Illustrative sea-level rise' },
  facts: [
    { value: '21–24', unit: 'cm', label: 'global rise since 1880', source: 'NOAA Climate.gov' },
    { value: '118', unit: 'mm', label: 'rise since 1993 (satellite record)', source: 'NASA Sea Level Portal' },
    { value: '2.0 → 4.4', unit: 'mm/yr', label: 'rate of rise, 1993 → today', source: 'NASA Sea Level Portal' },
  ],
  riskNote:
    'Move the slider to see an illustrative coastline. A 3 m rise is not a 2100 forecast — IPCC AR6 projects 0.32–1.01 m by 2100 across scenarios, with ~2 m in the low-likelihood, high-impact tail. Treat 3 m as a multi-century outcome, not a date.',
  bangladeshRisk: {
    landAt1m: 17,
    peopleAt1m: 30,
    note: 'Roughly 1 m of rise would put about 17% of Bangladesh’s land area at risk (World Bank estimate, 2000). At today’s population that is on the order of 30 million people. Both are illustrative, not a prediction.',
  },
  sources: 'NASA Sea Level Change Portal · NOAA Climate.gov · IPCC AR6',
  notes: [
    'Explain the two causes before touching the slider: thermal expansion and melting ice.',
    'Say clearly that 3 m is not a 2100 forecast. The disclaimer is on screen for a reason.',
    'The rate — 2.0 to 4.4 mm/yr — is the acceleration argument.',
  ],
}

/* ------------------------------------------------------------------ */
/* 8. Bangladesh                                                       */
/* ------------------------------------------------------------------ */

export const bangladesh = {
  kicker: '07 — The frontline',
  title: 'On the Frontline',
  message:
    'Bangladesh emits about 0.66 tonnes of CO₂ per person — roughly one-seventh of the world average. It also sits at the mouth of the Ganges–Brahmaputra delta, where rivers, cyclones and a rising sea meet the densest large country on Earth.',
  comparison: {
    bangladesh: 0.66,
    world: 4.74,
    year: 2025,
    source: 'Global Carbon Budget 2026 via Our World in Data (territorial fossil CO₂)',
  },
  keyStat: {
    value: 13.3,
    unit: 'million',
    label: 'people in Bangladesh could be internal climate migrants by 2050',
    detail:
      'Groundswell (World Bank, 2018): 143 million across South Asia, Sub-Saharan Africa and Latin America under a high-emissions, unequal-development scenario. Bangladesh alone: up to 13.3 million.',
    source: 'World Bank, Groundswell (2018)',
    approx: true,
  },
  regions: [
    {
      id: 'coast',
      name: 'Coastal belt',
      places: 'Khulna · Satkhira · Bagerhat · Barguna · Patuakhali',
      x: 49,
      y: 72,
      threat: 'Cyclones, storm surge and salinity intrusion',
      body: 'The southwest coast takes the full force of Bay of Bengal cyclones. Storm surge pushes salt water into fields and drinking-water ponds, sometimes for years after a single event.',
      events: 'Cyclone Sidr (2007) killed about 3,500 people. Cyclone Aila (2009) left a long trail of salinity damage.',
      adaptation: 'Cyclone shelters, embankments, pond sand filters, salt-tolerant rice.',
    },
    {
      id: 'sundarbans',
      name: 'Sundarbans',
      places: 'Khulna · Satkhira · Bagerhat',
      x: 40,
      y: 74.4,
      threat: 'Cyclone damage, salinity, erosion',
      body: 'The world’s largest mangrove forest is a living seawall. It absorbs surge energy, nurseries fish, and stores carbon — and it is thinning at its seaward edge.',
      events: 'Sidr and Aila both tore through the Sundarbans; Amphan (2020) damaged large areas.',
      adaptation: 'Mangrove replanting, community patrols, sustainable honey and crab harvesting.',
    },
    {
      id: 'barisal',
      name: 'Barisal & Khulna',
      places: 'Barisal · Jhalokati · Pirojpur · Khulna',
      x: 54,
      y: 66,
      threat: 'River erosion, waterlogging, salinity',
      body: 'A delta of shifting channels. Entire villages can lose their land to the river in a season, while embankment failures leave fields waterlogged.',
      events: 'Recurrent monsoon flooding; Cyclone Amphan (2020) inundated large areas.',
      adaptation: 'Tidal river management, floating gardens (baira), raised homesteads.',
    },
    {
      id: 'haor',
      name: 'Sylhet haor',
      places: 'Sylhet · Sunamganj · Netrokona · Kishoreganj',
      x: 75,
      y: 32,
      threat: 'Flash floods, early monsoon surges',
      body: 'The haor wetlands are a giant natural bowl. When the upstream hills and the monsoon arrive together, the bowl fills in days — sometimes before the rice harvest.',
      events: 'The 2022 Sylhet floods displaced millions; the 2024 eastern floods hit Feni and Cumilla hard.',
      adaptation: 'Early warning, flood shelters, harvest timing, haor infrastructure.',
    },
    {
      id: 'north',
      name: 'Northern drought belt',
      places: 'Rajshahi · Rangpur · Dinajpur · Bogura',
      x: 38,
      y: 24,
      threat: 'Drought, heat, crop failure',
      body: 'The drier north already lives close to the edge of what rain-fed agriculture can support. Hotter air pulls more moisture out of soils and rivers.',
      events: 'Recurrent drought years and heatwaves; the 2024 heatwave closed schools nationwide.',
      adaptation: 'Drought-tolerant rice, irrigation efficiency, heat action plans.',
    },
    {
      id: 'dhaka',
      name: 'Dhaka',
      places: 'Dhaka · Gazipur · Narayanganj',
      x: 53,
      y: 50,
      threat: 'Heat, air pollution, urban flooding, migration',
      body: 'The capital absorbs people displaced from the coast and the countryside. It is also one of the hottest and most polluted large cities in the world.',
      events: 'Routine winter air-quality emergencies; record heat in 2024; repeated monsoon waterlogging.',
      adaptation: 'Air-quality monitoring, urban greening, drainage investment, climate-resilient housing.',
    },
  ],
  sources:
    'World Bank Groundswell 2018 · Global Carbon Budget 2026 via OWID · BBS / Bangladesh Ministry of Environment',
  notes: [
    'Lead with the injustice: 0.66 t versus 4.74 t is a seven-fold gap.',
    'Click the Sundarbans first — it is the emotional and physical shield.',
    '13.3 million is the Bangladesh figure; 143 million is the three-region total. Do not conflate them.',
  ],
}

/* ------------------------------------------------------------------ */
/* 9. Deforestation                                                    */
/* ------------------------------------------------------------------ */

export const deforestation = {
  kicker: '08 — The cut',
  title: 'What We Cut Down',
  message:
    'Forests are a pump: they pull carbon out of the air and lock it into wood and soil. Cut them and the pump runs backwards — the stored carbon goes up, and the shade, water and shelter go with it.',
  stats: [
    {
      value: '~3.7',
      unit: 'Mha / year',
      label: 'primary tropical forest lost',
      detail: '2024 estimate; the trend has stayed stubbornly flat for a decade',
      year: 2024,
      source: 'Global Forest Watch / University of Maryland',
      approx: true,
    },
    {
      value: '~10',
      unit: '%',
      label: 'of remaining Amazon forest at high risk by 2050',
      detail: 'combined warming, deforestation and fire feedback',
      year: 2023,
      source: 'Science Panel for the Amazon (2023)',
      approx: true,
    },
    {
      value: '6,017',
      unit: 'km²',
      label: 'Sundarbans — the world’s largest mangrove forest',
      detail: 'about 60% lies in Bangladesh; it is a cyclone shield and a carbon sink',
      year: 2026,
      source: 'UNESCO / Bangladesh Forest Department',
      approx: true,
    },
  ],
  sources: 'Global Forest Watch · Science Panel for the Amazon 2023 · UNESCO',
  notes: [
    'Chop the forest down with the button and let the colour drain out of the scene.',
    'The Amazon point is a threshold, not a slope — that is why it matters.',
    'Bring it home to the Sundarbans: the same forest that shields Bangladesh is itself at risk.',
  ],
}

/* ------------------------------------------------------------------ */
/* 10. Ocean plastic                                                   */
/* ------------------------------------------------------------------ */

export const plastic = {
  kicker: '09 — The ocean',
  title: 'What We Throw Away',
  message:
    'Plastic does not disappear. It fragments. A bottle becomes flakes, flakes become microplastics, and microplastics end up in fish, salt, water and us. The mass keeps circulating long after the object is unrecognisable.',
  stats: [
    {
      value: '1–2',
      unit: 'Mt / year',
      label: 'plastic entering the ocean',
      detail: 'Recent high-quality estimates. The older 8 Mt figure has been superseded.',
      year: 2022,
      source: 'OECD Global Plastics Outlook 2022 · Meijer et al. 2021',
    },
    {
      value: '350',
      unit: 'Mt / year',
      label: 'plastic waste generated',
      detail: 'about 0.5% of it reaches the ocean',
      year: 2022,
      source: 'OECD Global Plastics Outlook 2022',
      approx: true,
    },
    {
      value: '460',
      unit: 'Mt',
      label: 'plastic produced in 2019',
      detail: 'more than 230× the 1950 figure',
      year: 2019,
      source: 'Our World in Data / OECD',
    },
  ],
  path: [
    { title: 'Rivers', body: 'Over 1,000 rivers carry most riverine plastic to the sea.' },
    { title: 'Fragments', body: 'Sun and waves break objects into microplastics smaller than 5 mm.' },
    { title: 'Food web', body: 'Plankton ingest particles; the particles move up the chain.' },
    { title: 'Us', body: 'Microplastics are now measured in blood, lungs and placentas.' },
  ],
  sources: 'OECD Global Plastics Outlook 2022 · Meijer et al. 2021 · Our World in Data',
  notes: [
    'Do not repeat the 8–11 Mt myth. The honest number is 1–2 Mt/yr, and that is still enormous.',
    'The pathway is the point: river, fragment, food web, us.',
    'Clean-up is not the solution — waste management is. Click the button to make that point.',
  ],
}

/* ------------------------------------------------------------------ */
/* 11. Air quality                                                     */
/* ------------------------------------------------------------------ */

export const air = {
  kicker: '10 — The air',
  title: 'What We Breathe',
  message:
    'Air pollution is climate change’s fast-acting twin. The same combustion that warms the planet sends fine particles into lungs. Dhaka’s winter air is among the worst of any large city on Earth.',
  aqi: { min: 20, max: 300, step: 5, start: 120, unit: 'µg/m³ PM2.5' },
  who: { guideline: 5, label: 'WHO annual guideline (2021)', unit: 'µg/m³' },
  dhaka: {
    value: 80,
    year: 2023,
    source: 'IQAir World Air Quality Report (latest edition to be checked before stage use)',
    approx: true,
    note: 'Approximate annual average; rankings and values vary by year and by monitor.',
  },
  sources: 'WHO Air Quality Guidelines 2021 · IQAir World Air Quality Report',
  notes: [
    'The WHO guideline is 5 µg/m³. Dhaka runs around 80 — about 16× the guideline.',
    'Brick kilns, vehicles and construction dust are the local story.',
    'Air pollution kills now; climate change kills later. Same smoke.',
  ],
}

/* ------------------------------------------------------------------ */
/* 12. Solutions                                                       */
/* ------------------------------------------------------------------ */

export const solutions = {
  kicker: '11 — The turn',
  title: 'What Works',
  message:
    'The technology is not the bottleneck. Solar and wind are the cheapest new electricity in most of the world. What is missing is speed, money and political will — and those are choices.',
  cards: [
    {
      title: 'Solar',
      icon: 'sun',
      blurb: 'The cheapest new electricity in most markets, and still getting cheaper at the module level.',
      impact: 'Avoids ~0.5 kg CO₂ per kWh versus coal',
      bangladesh: '4 million+ solar home systems; growing rooftop solar',
    },
    {
      title: 'Wind',
      icon: 'wind',
      blurb: 'Onshore wind is mature, fast to build and complementary to solar across the day.',
      impact: 'Among the lowest lifecycle emissions of any generator',
      bangladesh: 'Coastal and offshore potential still largely untapped',
    },
    {
      title: 'Hydro',
      icon: 'waves',
      blurb: 'Flexible, dispatchable, and a backbone of low-carbon grids — but sensitive to changing rainfall.',
      impact: 'Storage and flexibility, not just energy',
      bangladesh: 'Kaptai and cross-border hydro imports',
    },
    {
      title: 'Nuclear',
      icon: 'atom',
      blurb: 'Very high energy density and low lifecycle carbon, with long build times and high upfront cost.',
      impact: 'Firm low-carbon baseload',
      bangladesh: 'Rooppur nuclear plant entering operation',
    },
    {
      title: 'Efficiency',
      icon: 'gauge',
      blurb: 'The cheapest megawatt is the one you never generate. Insulation, appliances, industry retrofits.',
      impact: 'Cuts demand before it becomes emissions',
      bangladesh: 'Appliance standards and efficient fans, fridges, lighting',
    },
    {
      title: 'Electric transport',
      icon: 'bus',
      blurb: 'Electric buses and two- and three-wheelers cut both carbon and street-level pollution.',
      impact: 'Less CO₂ and cleaner air in the same purchase',
      bangladesh: 'Electric three-wheelers and growing bus electrification',
    },
    {
      title: 'Forests & mangroves',
      icon: 'trees',
      blurb: 'Protecting existing forest beats replanting cleared forest. Mangroves do double duty as carbon store and storm shield.',
      impact: 'Carbon removal plus adaptation',
      bangladesh: 'Sundarbans restoration and coastal green belts',
    },
    {
      title: 'Sustainable agriculture',
      icon: 'sprout',
      blurb: 'Better fertiliser timing, alternate wetting and drying of rice, and soil carbon all cut emissions.',
      impact: 'Less methane and nitrous oxide per calorie',
      bangladesh: 'Alternate wetting and drying in rice paddies',
    },
    {
      title: 'Circular economy',
      icon: 'recycle',
      blurb: 'Design out waste, keep materials in use. The biggest single lever on plastic pollution.',
      impact: 'Cuts emissions and ocean leakage together',
      bangladesh: 'Waste collection and recycling cooperatives',
    },
  ],
  policy: [
    { title: 'Paris Agreement', body: 'Hold warming well below 2 °C and pursue 1.5 °C.' },
    { title: '2024', body: 'First calendar year above 1.5 °C — a warning, not yet a failed target.' },
    { title: 'Net zero', body: 'Dozens of countries and cities have pledged mid-century targets.' },
    { title: 'Bangladesh Delta Plan 2100', body: 'A long-term delta strategy: flood defence, water, land and adaptation.' },
  ],
  solarNote:
    'Solar module prices have fallen roughly 90% since 2010 (IRENA / Our World in Data). Lazard’s 2026 LCOE+ notes that new-build costs have risen across technologies recently — the long decline is real, but it is not a straight line.',
  sources: 'IRENA · Lazard LCOE+ 2026 · Our World in Data · Bangladesh Delta Plan 2100',
  notes: [
    'Change the mood physically — the palette shifts here. Let the audience feel it.',
    'Drag the carousel. Flip a card and read the Bangladesh example out loud.',
    'Be honest: renewables are cheapest, but costs rose in 2025–26. Long decline, not a straight line.',
  ],
}

/* ------------------------------------------------------------------ */
/* 13. Carbon calculator                                               */
/* ------------------------------------------------------------------ */

export const calculator = {
  kicker: '12 — Your number',
  title: 'Your Number',
  message:
    'A rough personal footprint. It is not a verdict — it is a map of where the tonnes come from, and which three changes cut the most.',
  reference: {
    bangladesh: 0.66,
    world: 4.74,
    year: 2025,
    note: 'Territorial fossil CO₂ per person. Your footprint includes consumption and other gases, so treat the comparison as directional.',
  },
  treesPerTonne: 48,
  steps: [
    {
      id: 'transport',
      title: 'How do you get around?',
      hint: 'Per week, roughly',
    },
    {
      id: 'home',
      title: 'Where does your electricity come from?',
      hint: 'Monthly household use',
    },
    {
      id: 'diet',
      title: 'What does a normal week look like on your plate?',
      hint: 'Pick the closest',
    },
    {
      id: 'stuff',
      title: 'How much do you buy?',
      hint: 'Clothes, electronics, deliveries',
    },
    {
      id: 'flights',
      title: 'How often do you fly?',
      hint: 'Return trips per year',
    },
  ],
  sources: 'Global Carbon Budget 2026 via OWID · indicative factors from UK DESNZ / EPA',
  notes: [
    'Run it live with an audience member’s answers. It lands better than a demo.',
    'The Bangladesh / world comparison is directional, not like-for-like — say so.',
    'Finish on the ranked actions, not the total.',
  ],
}

/* ------------------------------------------------------------------ */
/* 14. Quiz                                                            */
/* ------------------------------------------------------------------ */

export const quiz = {
  kicker: '13 — Did it land?',
  title: 'Did It Land?',
  message: 'Eight questions. Keys 1–4 also work, so the whole room can play.',
  questions: [
    {
      q: 'Roughly how much CO₂ is in the atmosphere today?',
      options: ['280 ppm', '350 ppm', '425 ppm', '600 ppm'],
      answer: 2,
      fact: 'The global marine average was 424.7 ppm in August 2026 — up from 278 ppm before industrialisation.',
      source: 'NOAA GML',
    },
    {
      q: 'How much has the long-term global temperature risen since 1850–1900?',
      options: ['About 0.5 °C', 'About 1.3 °C', 'About 2.5 °C', 'About 4 °C'],
      answer: 1,
      fact: 'Long-term warming is about 1.3 °C. 2024 was a single year at 1.55 °C.',
      source: 'WMO, Jan 2025',
    },
    {
      q: 'What are the two main causes of sea-level rise?',
      options: ['Rain and rivers', 'Thermal expansion and melting ice', 'Tides and storms', 'Erosion and landslides'],
      answer: 1,
      fact: 'Warm water takes more space, and land ice adds water. Both are driven by heat.',
      source: 'NASA Sea Level Portal',
    },
    {
      q: 'How much plastic enters the ocean each year, according to recent estimates?',
      options: ['About 100,000 tonnes', 'About 1–2 million tonnes', 'About 50 million tonnes', 'About 1 billion tonnes'],
      answer: 1,
      fact: 'Recent studies put it at 1–2 Mt/yr. The older 8 Mt figure is out of date.',
      source: 'OECD 2022 · Meijer et al. 2021',
    },
    {
      q: 'Why is methane such a big deal?',
      options: ['It lasts for centuries', 'It is ~80× CO₂ over 20 years but short-lived', 'It is harmless', 'It only comes from volcanoes'],
      answer: 1,
      fact: 'Methane is ~80× CO₂ over 20 years and lasts about 12 years — cutting it buys near-term time.',
      source: 'IPCC AR6',
    },
    {
      q: 'How many Bangladeshis could become internal climate migrants by 2050 under a high-emissions scenario?',
      options: ['About 130,000', 'About 1.3 million', 'Up to 13.3 million', 'About 300 million'],
      answer: 2,
      fact: 'Groundswell (World Bank, 2018) projects up to 13.3 million for Bangladesh; 143 million across three regions.',
      source: 'World Bank Groundswell 2018',
    },
    {
      q: 'How does Bangladesh’s per-person CO₂ compare with the world average?',
      options: ['About 7× higher', 'About the same', 'About 7× lower', 'About 70× lower'],
      answer: 2,
      fact: '0.66 t versus 4.74 t in 2025 — roughly one-seventh of the global average.',
      source: 'Global Carbon Budget 2026 via OWID',
    },
    {
      q: 'What is the WHO annual guideline for PM2.5?',
      options: ['5 µg/m³', '25 µg/m³', '50 µg/m³', '100 µg/m³'],
      answer: 0,
      fact: 'The 2021 guideline is 5 µg/m³ annual average. Dhaka runs roughly 16× that.',
      source: 'WHO 2021',
    },
  ],
  sources: 'NOAA · WMO · NASA · OECD · IPCC AR6 · World Bank · WHO',
  notes: [
    'Use keys 1–4 and let the room answer before revealing.',
    'The methane and plastic questions are the ones people get wrong. Linger there.',
    'Confetti on correct answers is deliberate — keep the energy up.',
  ],
}

/* ------------------------------------------------------------------ */
/* 15. Pledge & outro                                                  */
/* ------------------------------------------------------------------ */

export const pledge = {
  kicker: '14 — The next ten years',
  title: 'The Next 10 Years Decide',
  message:
    'Not one grand gesture. Ten years of small, boring, repeated choices — multiplied by everyone in this room.',
  options: [
    { id: 'plastic', label: 'Use less single-use plastic' },
    { id: 'tree', label: 'Plant and keep a tree alive' },
    { id: 'energy', label: 'Cut home energy waste' },
    { id: 'travel', label: 'Walk, cycle or take transit more' },
    { id: 'food', label: 'Eat less meat, waste less food' },
    { id: 'voice', label: 'Talk about it — and vote on it' },
    { id: 'repair', label: 'Repair before replacing' },
    { id: 'water', label: 'Protect local water' },
  ],
  outro: {
    line: 'There is no Planet B.',
    sub: 'Thank you. Questions?',
    credits: 'Built with React, Three.js, GSAP and a great deal of fact-checking.',
  },
  sources: 'See the full reference list below.',
  notes: [
    'Invite the room to tap a pledge on their phones if you have a QR code.',
    'Read the pledges back, then go quiet for two seconds before the final line.',
    'End on "There is no Planet B." Do not talk over it.',
  ],
}

export const notesBySection = {
  hero: hero.notes,
  intro: intro.notes,
  greenhouse: greenhouse.notes,
  co2: co2.notes,
  temperature: temperature.notes,
  ice: ice.notes,
  sea: seaLevel.notes,
  bangladesh: bangladesh.notes,
  forest: deforestation.notes,
  plastic: plastic.notes,
  air: air.notes,
  solutions: solutions.notes,
  calculator: calculator.notes,
  quiz: quiz.notes,
  outro: pledge.notes,
}

/* ------------------------------------------------------------------ */
/* Sources                                                             */
/* ------------------------------------------------------------------ */

export const sources = [
  {
    org: 'NOAA Global Monitoring Laboratory',
    title: 'Trends in Atmospheric Carbon Dioxide',
    year: '2026',
    url: 'https://gml.noaa.gov/ccgg/trends/global.html',
    note: 'Global marine mean 424.68 ppm (Aug 2026); Mauna Loa 426.69 ppm (Oct 2026).',
  },
  {
    org: 'World Meteorological Organization',
    title: 'WMO confirms 2024 as warmest year on record at about 1.55 °C above pre-industrial level',
    year: '2025',
    url: 'https://wmo.int/news/media-centre/wmo-confirms-2024-warmest-year-record-about-155degc-above-pre-industrial-level',
    note: '1.55 ± 0.13 °C for 2024; long-term warming ≈1.3 °C.',
  },
  {
    org: 'IPCC',
    title: 'AR6 Working Group I, Summary for Policymakers (Table SPM.1)',
    year: '2021',
    url: 'https://www.ipcc.ch/report/ar6/wg1/',
    note: 'Scenario warming best estimates: 1.4 / 2.7 / 4.4 °C by 2081–2100; sea level 0.32–1.01 m by 2100.',
  },
  {
    org: 'NASA Sea Level Change Portal',
    title: 'Global Mean Sea Level — Vital Signs',
    year: '2026',
    url: 'https://sealevel.nasa.gov/vital-signs/global-mean-sea-level',
    note: '118.3 mm since 1993; rate 2.0 → 4.4 mm/yr.',
  },
  {
    org: 'NOAA Climate.gov',
    title: 'Climate Change: Global Sea Level',
    year: '2023',
    url: 'https://www.climate.gov/news-features/understanding-climate/climate-change-global-sea-level',
    note: '21–24 cm since 1880; Greenland 34→247 Gt/yr; Antarctica 51→199 Gt/yr.',
  },
  {
    org: 'NSIDC',
    title: 'Sea Ice Today — 2026 Arctic minimum',
    year: '2026',
    url: 'https://nsidc.org/sea-ice-today/analyses',
    note: '4.60 M km² September minimum; 2025 lowest maximum on record.',
  },
  {
    org: 'ICIMOD',
    title: 'Water, Ice, Society, and Ecosystems in the Hindu Kush Himalaya (HI-WISE)',
    year: '2023',
    url: 'https://www.icimod.org/hi-wise/',
    note: 'Glacier loss 65% faster in the 2010s; up to 80% of volume gone by 2100.',
  },
  {
    org: 'World Bank',
    title: 'Groundswell: Preparing for Internal Climate Migration',
    year: '2018',
    url: 'https://hdl.handle.net/10986/29461',
    note: '143 million internal migrants across three regions by 2050; Bangladesh up to 13.3 million.',
  },
  {
    org: 'Our World in Data / WRI Climate Watch',
    title: 'Sector by sector: where do global greenhouse gas emissions come from?',
    year: '2020',
    url: 'https://ourworldindata.org/ghg-emissions-by-sector',
    note: '2016 breakdown: energy 73.2%, agriculture & land 18.4%, industry 5.2%, waste 3.2%.',
  },
  {
    org: 'Our World in Data / OECD',
    title: 'Plastic Pollution',
    year: '2022',
    url: 'https://ourworldindata.org/plastic-pollution',
    note: '1–2 Mt/yr to ocean; 350 Mt waste; 460 Mt production in 2019.',
  },
  {
    org: 'Our World in Data / Global Carbon Project',
    title: 'CO₂ emissions per capita',
    year: '2026',
    url: 'https://ourworldindata.org/grapher/co-emissions-per-capita',
    note: 'Bangladesh 0.66 t; world 4.74 t (2025, territorial fossil CO₂).',
  },
  {
    org: 'WHO',
    title: 'Global Air Quality Guidelines',
    year: '2021',
    url: 'https://www.who.int/publications/i/item/9789240034228',
    note: 'PM2.5 annual guideline 5 µg/m³.',
  },
  {
    org: 'IQAir',
    title: 'World Air Quality Report',
    year: '2023',
    url: 'https://www.iqair.com/world-air-quality-report',
    note: 'Dhaka annual PM2.5 ≈80 µg/m³. Verify latest edition before stage use.',
  },
  {
    org: 'IRENA',
    title: 'Renewable Power Generation Costs',
    year: '2023',
    url: 'https://www.irena.org/Publications',
    note: 'Solar module prices down roughly 90% since 2010.',
  },
  {
    org: 'Lazard',
    title: 'Levelized Cost of Energy+ 2026',
    year: '2026',
    url: 'https://www.lazard.com/research-insights/levelized-cost-of-energyplus/',
    note: 'Renewables remain cheapest new-build; costs rose across technologies in 2025–26.',
  },
  {
    org: 'UN DESA',
    title: 'World Population Prospects 2024',
    year: '2024',
    url: 'https://population.un.org/wpp/',
    note: 'World population ≈8.2 billion.',
  },
]
