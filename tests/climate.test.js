import { describe, it, expect } from 'vitest'
import { computeFootprint, pm25ToAqi, aqiCategory, treesFor, seaLevelExposure } from '../src/lib/climate.js'

describe('computeFootprint', () => {
  it('converts electricity alone using 0.55 kg CO2e per kWh', () => {
    const r = computeFootprint({ electricityKwh: 1000 })
    expect(r.total).toBeCloseTo(0.55, 2)
  })

  it('adds diet, transport, shopping and flights additively', () => {
    const r = computeFootprint({
      carKm: 100,
      electricityKwh: 200,
      diet: 'meat',
      shopping: 'medium',
      flights: 2,
    })
    // 17 + 110 + 2500 + 800 + 500 = 3927 kg
    expect(r.total).toBeCloseTo(3.927, 3)
  })

  it('returns a breakdown that sums to the total', () => {
    const r = computeFootprint({ carKm: 50, electricityKwh: 100, diet: 'mixed', shopping: 'low', flights: 1 })
    const sum = Object.values(r.breakdown).reduce((a, b) => a + b, 0)
    expect(sum).toBeCloseTo(r.total, 6)
  })

  it('ranks actions and never returns more than three', () => {
    const r = computeFootprint({ carKm: 500, electricityKwh: 1000, diet: 'meat', shopping: 'high', flights: 4 })
    expect(r.topActions.length).toBe(3)
    expect(r.topActions[0].saving).toBeGreaterThan(0)
    const savings = r.topActions.map((a) => a.saving)
    expect(savings[0]).toBeGreaterThanOrEqual(savings[1])
    expect(savings[1]).toBeGreaterThanOrEqual(savings[2])
  })

  it('handles empty input', () => {
    const r = computeFootprint({})
    expect(r.total).toBe(0)
    expect(r.topActions.length).toBeLessThanOrEqual(3)
  })
})

describe('pm25ToAqi', () => {
  it('maps breakpoint values', () => {
    expect(pm25ToAqi(0)).toBe(0)
    expect(pm25ToAqi(12)).toBe(50)
    expect(pm25ToAqi(35.4)).toBeGreaterThan(99)
    expect(pm25ToAqi(35.4)).toBeLessThan(101)
    expect(pm25ToAqi(500)).toBe(500)
  })

  it('clamps below zero and above 500', () => {
    expect(pm25ToAqi(-10)).toBe(0)
    expect(pm25ToAqi(9000)).toBe(500)
  })
})

describe('aqiCategory', () => {
  it('labels bands', () => {
    expect(aqiCategory(25)).toBe('Good')
    expect(aqiCategory(75)).toBe('Moderate')
    expect(aqiCategory(130)).toBe('Unhealthy for sensitive groups')
    expect(aqiCategory(180)).toBe('Unhealthy')
    expect(aqiCategory(350)).toBe('Hazardous')
  })
})

describe('treesFor', () => {
  it('uses 48 trees per tonne', () => {
    expect(treesFor(1)).toBe(48)
    expect(treesFor(0)).toBe(0)
  })
})

describe('seaLevelExposure', () => {
  it('is zero at zero metres', () => {
    expect(seaLevelExposure(0).landPct).toBe(0)
  })

  it('reaches the World Bank 17% / 1 m reference point', () => {
    expect(seaLevelExposure(1).landPct).toBeCloseTo(17, 5)
    expect(seaLevelExposure(1).peopleM).toBeCloseTo(29.4, 1)
  })

  it('caps at full inundation', () => {
    expect(seaLevelExposure(10).landPct).toBeLessThanOrEqual(100)
  })
})
