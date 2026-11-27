import { useEffect, useMemo, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import SectionShell from '../components/ui/SectionShell'
import Reveal from '../components/ui/Reveal'
import Range from '../components/ui/Range'
import Segmented from '../components/ui/Segmented'
import { temperature } from '../data/content'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useStore } from '../store/useStore'

const W = 820
const H = 258
const PAD = { l: 40, r: 16, t: 14, b: 30 }
const Y_MIN = -0.4
const Y_MAX = 4.8

function interpolate(points, year) {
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

const observedMap = new Map(temperature.observed.map((d) => [d.year, d.value]))

function valueFor(year, scenario) {
  if (year <= 2024) {
    if (observedMap.has(year)) return observedMap.get(year)
    return interpolate(temperature.observed.map((d) => [d.year, d.value]), year)
  }
  return interpolate(temperature.projections[scenario], year)
}

const STRIPES = [
  [8, 48, 107],
  [33, 102, 172],
  [103, 169, 207],
  [208, 225, 230],
  [253, 219, 199],
  [244, 109, 67],
  [178, 24, 43],
  [103, 0, 13],
]

function stripeColor(v) {
  const t = Math.min(1, Math.max(0, (v + 0.55) / 2.1))
  const idx = Math.min(STRIPES.length - 1, Math.floor(t * (STRIPES.length - 1)))
  const [r, g, b] = STRIPES[idx]
  return `rgb(${r},${g},${b})`
}

export default function Temperature({ index }) {
  const year = useStore((s) => s.year)
  const setYear = useStore((s) => s.setYear)
  const scenario = useStore((s) => s.scenario)
  const setScenario = useStore((s) => s.setScenario)
  const [playing, setPlaying] = useState(false)
  const timer = useRef(0)

  const activeScenario = temperature.scenarios.find((s) => s.id === scenario)
  const color = activeScenario?.color ?? 'var(--accent)'
  const shown = valueFor(year, scenario)

  const x = (yr) => PAD.l + ((yr - temperature.startYear) / (temperature.endYear - temperature.startYear)) * (W - PAD.l - PAD.r)
  const y = (v) => PAD.t + ((Y_MAX - v) / (Y_MAX - Y_MIN)) * (H - PAD.t - PAD.b)
  const path = (pts) =>
    pts.map(([yr, v], i) => `${i ? 'L' : 'M'}${x(yr).toFixed(1)} ${y(v).toFixed(1)}`).join(' ')

  const observedPath = useMemo(() => {
    const pts = temperature.observed
      .filter((d) => d.year <= Math.min(year, 2024))
      .map((d) => [d.year, d.value])
    return path(pts)
  }, [year])

  const projectionPath = useMemo(() => {
    if (year <= 2024) return ''
    const pts = [[2024, 1.55], ...temperature.projections[scenario].filter(([yr]) => yr > 2024 && yr <= year)]
    if (pts[pts.length - 1][0] < year) pts.push([year, shown])
    return path(pts)
  }, [year, scenario, shown])

  useEffect(() => {
    if (!playing) return undefined
    timer.current = window.setInterval(() => {
      const current = useStore.getState().year
      if (current >= temperature.endYear) {
        setPlaying(false)
        return
      }
      useStore.getState().setYear(Math.min(temperature.endYear, current + 3))
    }, 70)
    return () => window.clearInterval(timer.current)
  }, [playing])

  useEffect(() => () => window.clearInterval(timer.current), [])

  const mobile = useMediaQuery('(max-width: 700px)')

  if (mobile) {
    const MW = 360
    const MH = 220
    const MPAD = { l: 30, r: 8, t: 10, b: 26 }
    const mx = (yr) => MPAD.l + ((yr - temperature.startYear) / (temperature.endYear - temperature.startYear)) * (MW - MPAD.l - MPAD.r)
    const my = (v) => MPAD.t + ((Y_MAX - v) / (Y_MAX - Y_MIN)) * (MH - MPAD.t - MPAD.b)
    const mPath = (pts) => pts.map(([yr, v], i) => `${i ? 'L' : 'M'}${mx(yr).toFixed(1)} ${my(v).toFixed(1)}`).join(' ')
    const observed = temperature.observed
      .filter((d) => d.year <= Math.min(year, 2024))
      .map((d) => [d.year, d.value])
    let projected = []
    if (year > 2024) {
      projected = [[2024, 1.55], ...temperature.projections[scenario].filter(([yr]) => yr > 2024 && yr <= year)]
      if (projected[projected.length - 1][0] < year) projected.push([year, shown])
    }
    const keyYears = [1880, 1950, 2000, 2024, 2050, 2100]

    return (
      <SectionShell
        id="temperature"
        index={index}
        theme="heat"
        kicker={temperature.kicker}
        title={temperature.title}
        message={temperature.message}
        source={temperature.sources}
        mobile
      >
        <div className="m-stack">
          <div className="glass card m-card">
            <div className="year-readout">
              <span className="year-readout__year mono" style={{ fontSize: '2.6rem' }}>{year}</span>
              <span className="year-readout__temp mono" style={{ '--scenario-color': color, fontSize: '1.4rem' }}>
                +{shown.toFixed(2)} °C
              </span>
            </div>
            <p className="m-note" style={{ marginTop: '0.3rem' }}>
              {year <= 2024 ? 'OBSERVED / RECONSTRUCTED' : `${activeScenario.label} PROJECTION`}
            </p>

            <svg
              className="m-temp-chart"
              viewBox={`0 0 ${MW} ${MH}`}
              role="img"
              aria-label={`Temperature chart, ${year}, ${shown.toFixed(2)} degrees above pre-industrial`}
            >
              <g className="chart__grid">
                {[0, 1, 2, 3, 4].map((v) => (
                  <g key={v}>
                    <line x1={MPAD.l} x2={MW - MPAD.r} y1={my(v)} y2={my(v)} />
                    <text x={MPAD.l - 6} y={my(v) + 4} textAnchor="end" className="chart__label">{v}°</text>
                  </g>
                ))}
                {[1880, 1950, 2000, 2050, 2100].map((yr) => (
                  <text key={yr} x={mx(yr)} y={MH - 8} textAnchor="middle" className="chart__label">{yr}</text>
                ))}
              </g>
              {temperature.scenarios.map((s) => (
                <path
                  key={s.id}
                  d={mPath([[2024, 1.55], ...temperature.projections[s.id]])}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={s.id === scenario ? 1.6 : 1}
                  strokeDasharray={s.id === scenario ? '0' : '4 6'}
                  opacity={s.id === scenario ? 0.5 : 0.22}
                />
              ))}
              <path d={mPath(observed)} className="chart__path" stroke="#f2f7ff" />
              {projected.length > 0 && <path d={mPath(projected)} className="chart__path" stroke={color} />}
              <line x1={mx(year)} x2={mx(year)} y1={MPAD.t} y2={MH - MPAD.b} stroke={color} strokeWidth="1" opacity="0.5" strokeDasharray="3 4" />
              <circle cx={mx(year)} cy={my(shown)} r="4" fill={color} stroke="#04070f" strokeWidth="2" />
            </svg>

            <div className="m-year-list">
              {keyYears.map((yr) => {
                const v = valueFor(yr, scenario)
                return (
                  <div key={yr} className={`m-year-list__item ${yr === year ? 'is-on' : ''}`}>
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--paper)' }}>{yr}</div>
                    <div className="mono" style={{ fontSize: '0.85rem', color }}>
                      +{v.toFixed(2)} °C
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="m-controls" style={{ marginTop: '1rem' }}>
              <Range
                id="year-slider-mobile"
                label="Year"
                value={year}
                min={temperature.startYear}
                max={temperature.endYear}
                step={1}
                unit={year <= 2024 ? 'observed' : activeScenario.short}
                onChange={setYear}
                display={year}
              />
              <Segmented
                options={temperature.scenarios.map((s) => ({ id: s.id, label: s.label }))}
                value={scenario}
                onChange={setScenario}
                ariaLabel="Emissions scenario"
              />
              <button
                type="button"
                className="btn"
                style={{ minHeight: 44 }}
                onClick={() => {
                  if (year >= temperature.endYear) setYear(1880)
                  setPlaying((p) => !p)
                }}
                aria-label={playing ? 'Pause timeline' : 'Play timeline'}
              >
                {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
                {playing ? 'Pause' : 'Play'} timeline
              </button>
            </div>

            <div className="m-stripes" aria-hidden="true">
              {temperature.observed.map((d) => (
                <span key={d.year} style={{ background: stripeColor(d.value) }} title={`${d.year}: ${d.value > 0 ? '+' : ''}${d.value} °C`} />
              ))}
            </div>
            <p className="m-note" style={{ marginTop: '0.45rem' }}>
              WARMING STRIPES 1880 → 2024 · BLUE = COOLER · RED = WARMER
            </p>
          </div>

          <div className="m-consequences" style={{ '--scenario-color': color }}>
            {temperature.consequences.map((c) => (
              <div key={c.title} className={`m-consequence ${shown >= c.at ? 'is-on' : ''}`}>
                <strong>{c.at} °C — {c.title}</strong>
                <span>{c.body}</span>
              </div>
            ))}
          </div>
          <p className="m-note">
            Historical line is approximate. Headline values: WMO (2024) and IPCC AR6 SPM Table SPM.1.
            The three futures are choices, not forecasts.
          </p>
        </div>
      </SectionShell>
    )
  }

  return (
    <SectionShell
      id="temperature"
      index={index}
      theme="heat"
      kicker={temperature.kicker}
      title={temperature.title}
      message={temperature.message}
      source={temperature.sources}
    >
      <div className="temp-layout">
        <Reveal>
          <div className="glass card" style={{ padding: 'clamp(1.1rem, 2.6vw, 2rem)' }}>
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: '1.1rem' }}>
            <div className="year-readout">
              <span className="year-readout__year mono">{year}</span>
              <span className="year-readout__temp mono" style={{ '--scenario-color': color }}>
                +{shown.toFixed(2)} °C
              </span>
              <span className="tag" style={{ color }}>
                {year <= 2024 ? 'Observed / reconstructed' : `${activeScenario.label} projection`}
              </span>
            </div>
            <div className="row">
              <Segmented
                options={temperature.scenarios.map((s) => ({ id: s.id, label: s.label }))}
                value={scenario}
                onChange={setScenario}
                ariaLabel="Emissions scenario"
              />
              <button
                type="button"
                className="btn btn--sm"
                onClick={() => {
                  if (year >= temperature.endYear) setYear(1880)
                  setPlaying((p) => !p)
                }}
                aria-label={playing ? 'Pause timeline' : 'Play timeline'}
              >
                {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
                {playing ? 'Pause' : 'Play'}
              </button>
            </div>
          </div>

          <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Temperature chart, ${year}, ${shown.toFixed(2)} degrees above pre-industrial`}>
            <g className="chart__grid">
              {[0, 1, 2, 3, 4].map((v) => (
                <g key={v}>
                  <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} />
                  <text x={PAD.l - 8} y={y(v) + 3} textAnchor="end" className="chart__label">
                    {v}°
                  </text>
                </g>
              ))}
              {[1880, 1950, 2000, 2050, 2100].map((yr) => (
                <text key={yr} x={x(yr)} y={H - 10} textAnchor="middle" className="chart__label">
                  {yr}
                </text>
              ))}
            </g>

            {temperature.scenarios.map((s) => (
              <path
                key={s.id}
                d={path(s.id === scenario ? [[2024, 1.55], ...temperature.projections[s.id]] : temperature.projections[s.id])}
                fill="none"
                stroke={s.color}
                strokeWidth={s.id === scenario ? 1.6 : 1}
                strokeDasharray={s.id === scenario ? '0' : '4 6'}
                opacity={s.id === scenario ? 0.45 : 0.22}
              />
            ))}

            <path d={observedPath} className="chart__path" stroke="#f2f7ff" />
            {projectionPath && <path d={projectionPath} className="chart__path" stroke={color} />}

            <line x1={x(year)} x2={x(year)} y1={PAD.t} y2={H - PAD.b} stroke={color} strokeWidth="1" opacity="0.5" strokeDasharray="3 4" />
            <circle cx={x(year)} cy={y(shown)} r="5" fill={color} stroke="#04070f" strokeWidth="2" />
          </svg>

          <div style={{ marginTop: '1.2rem' }}>
            <Range
              id="year-slider"
              label="Year"
              value={year}
              min={temperature.startYear}
              max={temperature.endYear}
              step={1}
              unit={year <= 2024 ? 'observed' : activeScenario.short}
              onChange={setYear}
              display={year}
            />
          </div>

          <div className="stripes" aria-hidden="true">
            {temperature.observed.map((d) => (
              <span key={d.year} className="stripe" style={{ background: stripeColor(d.value) }} title={`${d.year}: ${d.value > 0 ? '+' : ''}${d.value} °C`} />
            ))}
          </div>
          <p className="mono" style={{ fontSize: '0.62rem', color: 'var(--faint)', marginTop: '0.5rem' }}>
            WARMING STRIPES 1880 → 2024 · BLUE = COOLER THAN 1850–1900 · RED = WARMER
          </p>
        </div>
        </Reveal>

        <div className="temp-side">
          <div className="consequences consequences--stack" style={{ '--scenario-color': color }}>
            {temperature.consequences.map((c) => (
              <div key={c.title} className={`consequence ${shown >= c.at ? 'is-on' : ''}`}>
                <strong>
                  {c.at} °C — {c.title}
                </strong>
                <span>{c.body}</span>
              </div>
            ))}
          </div>

          <p className="mono temp-note">
            Historical line is an approximate visualisation. Headline values: WMO (2024) and IPCC AR6 SPM
            Table SPM.1 best estimates for 2081–2100. The three futures are choices, not forecasts.
          </p>
        </div>
      </div>
    </SectionShell>
  )
}
