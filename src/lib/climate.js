/**
 * Pure, testable climate maths. No React, no DOM.
 */

export const BANGLADESH_POP_M = 173

const KG = {
  carPerKm: 0.17,
  motorbikePerKm: 0.09,
  busPerKm: 0.05,
  electricityPerKwh: 0.55,
  flight: 250,
  diet: { meat: 2500, mixed: 1700, veg: 1250, vegan: 1000 },
  shopping: { low: 300, medium: 800, high: 1600 },
}

const num = (v) => (Number.isFinite(v) ? Math.max(0, v) : 0)

export function computeFootprint(input = {}) {
  const carKm = num(input.carKm)
  const motorbikeKm = num(input.motorbikeKm)
  const busKm = num(input.busKm)
  const electricityKwh = num(input.electricityKwh)
  const flights = num(input.flights)
  const diet = KG.diet[input.diet] ?? 0
  const shopping = KG.shopping[input.shopping] ?? 0

  const kg = {
    car: carKm * KG.carPerKm,
    motorbike: motorbikeKm * KG.motorbikePerKm,
    bus: busKm * KG.busPerKm,
    electricity: electricityKwh * KG.electricityPerKwh,
    diet,
    shopping,
    flights: flights * KG.flight,
  }

  const breakdown = {}
  let totalKg = 0
  for (const [k, v] of Object.entries(kg)) {
    breakdown[k] = v / 1000
    totalKg += v
  }

  const actions = [
    {
      key: 'diet',
      label: 'Shift one diet step down',
      saving:
        input.diet === 'meat' ? 1.25 : input.diet === 'mixed' ? 0.45 : input.diet === 'veg' ? 0.25 : 0,
      detail: 'Meat-heavy weeks carry roughly 2.5 t a year; plant-forward weeks far less.',
    },
    {
      key: 'car',
      label: 'Drive 25% fewer kilometres',
      saving: (carKm * KG.carPerKm * 0.25) / 1000,
      detail: 'Short trips are the easiest to replace with walking, cycling or transit.',
    },
    {
      key: 'electricity',
      label: 'Cut home electricity 20%',
      saving: (electricityKwh * KG.electricityPerKwh * 0.2) / 1000,
      detail: 'Fans, fridges, lighting and cooling are the big three in most homes.',
    },
    {
      key: 'flights',
      label: 'Skip one return flight',
      saving: flights > 0 ? 0.25 : 0,
      detail: 'One return short-haul flight is roughly a quarter of a tonne.',
    },
    {
      key: 'shopping',
      label: 'Buy one level less',
      saving:
        input.shopping === 'high' ? 0.8 : input.shopping === 'medium' ? 0.5 : input.shopping === 'low' ? 0.15 : 0,
      detail: 'Clothes, electronics and deliveries carry embodied emissions.',
    },
  ]

  const topActions = actions
    .filter((a) => a.saving > 0)
    .sort((a, b) => b.saving - a.saving)
    .slice(0, 3)
    .map((a) => ({ ...a, saving: Number(a.saving.toFixed(2)) }))

  const total = Object.values(breakdown).reduce((a, b) => a + b, 0)

  return {
    total: Number(total.toFixed(6)),
    breakdown,
    topActions,
    inputs: { carKm, motorbikeKm, busKm, electricityKwh, flights, diet: input.diet ?? null, shopping: input.shopping ?? null },
  }
}

/* US EPA PM2.5 breakpoints: [concentration low, high, AQI low, high] */
const PM_BANDS = [
  [0, 12, 0, 50],
  [12.1, 35.4, 51, 100],
  [35.5, 55.4, 101, 150],
  [55.5, 150.4, 151, 200],
  [150.5, 250.4, 201, 300],
  [250.5, 350.4, 301, 400],
  [350.5, 500.4, 401, 500],
]

export function pm25ToAqi(pm25) {
  const v = Number.isFinite(pm25) ? Math.max(0, pm25) : 0
  if (v > 500.4) return 500
  const band = PM_BANDS.find(([lo, hi]) => v >= lo && v <= hi) ?? PM_BANDS[0]
  const [cLo, cHi, aLo, aHi] = band
  if (cHi === cLo) return aLo
  return Math.round(aLo + ((v - cLo) / (cHi - cLo)) * (aHi - aLo))
}

export function aqiCategory(aqi) {
  if (aqi <= 50) return 'Good'
  if (aqi <= 100) return 'Moderate'
  if (aqi <= 150) return 'Unhealthy for sensitive groups'
  if (aqi <= 200) return 'Unhealthy'
  if (aqi <= 300) return 'Very unhealthy'
  return 'Hazardous'
}

export function aqiColor(aqi) {
  if (aqi <= 50) return '#22c55e'
  if (aqi <= 100) return '#facc15'
  if (aqi <= 150) return '#f97316'
  if (aqi <= 200) return '#ef4444'
  if (aqi <= 300) return '#a855f7'
  return '#7f1d1d'
}

export function treesFor(tonnes) {
  return Math.round(num(tonnes) * 48)
}

export function seaLevelExposure(metres) {
  const m = Math.max(0, Number.isFinite(metres) ? metres : 0)
  const landPct = Math.min(100, 17 * m)
  return {
    landPct: Number(landPct.toFixed(2)),
    peopleM: Number(((landPct / 100) * BANGLADESH_POP_M).toFixed(2)),
  }
}
