import SectionShell from '../components/ui/SectionShell'
import Reveal from '../components/ui/Reveal'
import Range from '../components/ui/Range'
import { air } from '../data/content'
import { useStore } from '../store/useStore'
import { aqiCategory, aqiColor, pm25ToAqi } from '../lib/climate'
import { useMediaQuery } from '../hooks/useMediaQuery'

const R = 46
const CIRC = 2 * Math.PI * R
const SPAN = 0.75 // three-quarter gauge

export default function Air({ index }) {
  const value = useStore((s) => s.aqi)
  const setValue = useStore((s) => s.setAqi)
  const aqi = pm25ToAqi(value)
  const cat = aqiCategory(aqi)
  const color = aqiColor(aqi)

  const frac = Math.min(1, value / 300)
  const dash = CIRC * SPAN
  const offset = dash - dash * frac

  const haze = Math.min(1, 0.12 + value / 320)
  const sunOpacity = Math.max(0.08, 0.62 - value / 460)
  const mobile = useMediaQuery('(max-width: 700px)')

  if (mobile) {
    const bars = [
      { label: 'WHO guideline', value: air.who.guideline, color: '#22c55e', pct: 2 },
      { label: 'Dhaka (annual)', value: `${air.dhaka.value}${air.dhaka.approx ? '~' : ''}`, color: '#f97316', pct: Math.min(100, (air.dhaka.value / 300) * 100) },
      { label: 'Your slider', value, color, pct: Math.min(100, (value / 300) * 100) },
    ]

    return (
      <SectionShell
        id="air"
        index={index}
        theme="earth"
        kicker={air.kicker}
        title={air.title}
        message={air.message}
        source={air.sources}
        mobile
      >
        <div className="m-stack">
          <div className="glass card m-card">
            <svg className="gauge m-aqi-gauge" viewBox="0 0 120 120" role="img" aria-label={`${value} micrograms per cubic metre, AQI ${aqi}, ${cat}`}>
              <g transform="rotate(135 60 60)">
                <circle className="gauge__track" cx="60" cy="60" r={R} strokeDasharray={`${dash} ${CIRC}`} />
                <circle
                  className="gauge__value"
                  cx="60"
                  cy="60"
                  r={R}
                  stroke={color}
                  strokeDasharray={`${dash} ${CIRC}`}
                  strokeDashoffset={offset}
                  style={{ filter: `drop-shadow(0 0 6px ${color}88)` }}
                />
              </g>
              <text x="60" y="58" textAnchor="middle" className="gauge__num">{value}</text>
              <text x="60" y="70" textAnchor="middle" className="gauge__cat">µg/m³ PM2.5</text>
              <text x="60" y="86" textAnchor="middle" fill={color} fontFamily="JetBrains Mono, monospace" fontSize="7.5" letterSpacing="0.8">
                {cat.toUpperCase()}
              </text>
            </svg>
            <div style={{ marginTop: '0.6rem' }}>
              <Range
                id="aqi-slider-mobile"
                label="PM2.5 concentration"
                value={value}
                min={air.aqi.min}
                max={air.aqi.max}
                step={air.aqi.step}
                unit="µg/m³"
                onChange={setValue}
                display={value}
              />
            </div>
            <div className="m-air-bars" style={{ marginTop: '1rem' }}>
              {bars.map((b) => (
                <div key={b.label} className="m-air-bar">
                  <span>{b.label}</span>
                  <span className="mono">{b.value}</span>
                  <div className="m-air-bar__track">
                    <div className="m-air-bar__fill" style={{ width: `${b.pct}%`, background: b.color }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="m-note" style={{ marginTop: '0.7rem' }}>
              WHO 2021 ANNUAL GUIDELINE {air.who.guideline} µg/m³ · DHAKA ≈{Math.round(air.dhaka.value / air.who.guideline)}× THE GUIDELINE
            </p>
          </div>

          <div className="skyline m-skyline" aria-hidden="true">
            <div className="skyline__sun" style={{ opacity: sunOpacity }} />
            <div className="skyline__bldgs">
              {[38, 62, 48, 84, 56, 96, 44, 72, 52, 88, 60, 40, 68, 50, 78].map((h, i) => (
                <div key={i} className="bldg" style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="skyline__haze" style={{ opacity: haze }} />
            <div className="media__overlay">
              <p className="mono" style={{ fontSize: '0.62rem', color: 'rgba(242,247,255,.75)' }}>SAME SMOKE — DIFFERENT CLOCK</p>
            </div>
          </div>

          <div className="glass card m-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem' }}>
              <h3 style={{ margin: 0, fontSize: '1rem' }}>Dhaka, annual average</h3>
              <span className="tag">{air.dhaka.year}{air.dhaka.approx ? ' · approx.' : ''}</span>
            </div>
            <div className="mono" style={{ fontSize: '2rem', color: '#f97316', lineHeight: 1.1, marginTop: '0.4rem' }}>
              ≈{air.dhaka.value}
              <span style={{ fontSize: '0.36em', color: 'var(--muted)' }}> µg/m³ PM2.5</span>
            </div>
            <p className="muted" style={{ fontSize: '0.78rem', marginTop: '0.25rem' }}>{air.dhaka.note}</p>
            <p className="m-note" style={{ marginTop: '0.4rem' }}>{air.dhaka.source}</p>
          </div>

          <div className="glass card m-card">
            <h3 style={{ fontSize: '1rem' }}>What makes it?</h3>
            <p style={{ fontSize: '0.82rem' }}>
              Brick kilns, vehicle exhaust, road and construction dust, and the burning of solid fuel.
              Cutting this pollution cools the climate and saves lives in the same decade.
            </p>
          </div>
        </div>
      </SectionShell>
    )
  }

  return (
    <SectionShell
      id="air"
      index={index}
      theme="earth"
      kicker={air.kicker}
      title={air.title}
      message={air.message}
      source={air.sources}
    >
      <div className="aqi-wrap">
        <Reveal>
          <div className="glass card" style={{ padding: '1.2rem' }}>
            <svg className="gauge" viewBox="0 0 120 120" role="img" aria-label={`${value} micrograms per cubic metre, AQI ${aqi}, ${cat}`}>
              <g transform="rotate(135 60 60)">
                <circle className="gauge__track" cx="60" cy="60" r={R} strokeDasharray={`${dash} ${CIRC}`} />
                <circle
                  className="gauge__value"
                  cx="60"
                  cy="60"
                  r={R}
                  stroke={color}
                  strokeDasharray={`${dash} ${CIRC}`}
                  strokeDashoffset={offset}
                  style={{ filter: `drop-shadow(0 0 6px ${color}88)` }}
                />
              </g>
              <text x="60" y="58" textAnchor="middle" className="gauge__num">
                {value}
              </text>
              <text x="60" y="70" textAnchor="middle" className="gauge__cat">
                µg/m³ PM2.5
              </text>
              <text x="60" y="86" textAnchor="middle" fill={color} fontFamily="JetBrains Mono, monospace" fontSize="7.5" letterSpacing="0.8">
                {cat.toUpperCase()}
              </text>
            </svg>
            <div style={{ marginTop: '0.6rem' }}>
              <Range
                id="aqi-slider"
                label="PM2.5 concentration"
                value={value}
                min={air.aqi.min}
                max={air.aqi.max}
                step={air.aqi.step}
                unit="µg/m³"
                onChange={setValue}
                display={value}
              />
            </div>
            <div className="bars">
              <div className="bar">
                <span>WHO guideline</span>
                <div className="bar__track">
                  <div className="bar__fill" style={{ '--w': '2%', background: '#22c55e' }} />
                </div>
                <span className="bar__val">{air.who.guideline}</span>
              </div>
              <div className="bar">
                <span>Dhaka (annual)</span>
                <div className="bar__track">
                  <div
                    className="bar__fill"
                    style={{ '--w': `${Math.min(100, (air.dhaka.value / 300) * 100)}%`, background: '#f97316' }}
                  />
                </div>
                <span className="bar__val">
                  {air.dhaka.value}
                  {air.dhaka.approx ? '~' : ''}
                </span>
              </div>
              <div className="bar">
                <span>Your slider</span>
                <div className="bar__track">
                  <div className="bar__fill" style={{ '--w': `${Math.min(100, (value / 300) * 100)}%`, background: color }} />
                </div>
                <span className="bar__val">{value}</span>
              </div>
            </div>
            <p className="mono" style={{ fontSize: '0.6rem', color: 'var(--faint)', marginTop: '0.7rem' }}>
              WHO 2021 ANNUAL GUIDELINE {air.who.guideline} µg/m³ · DHAKA ≈{Math.round(air.dhaka.value / air.who.guideline)}× THE GUIDELINE
            </p>
          </div>
        </Reveal>

        <div className="stack">
          <Reveal delay={0.08}>
            <div className="skyline" aria-hidden="true">
              <div className="skyline__sun" style={{ opacity: sunOpacity }} />
              <div className="skyline__bldgs">
                {[38, 62, 48, 84, 56, 96, 44, 72, 52, 88, 60, 40, 68, 50, 78].map((h, i) => (
                  <div key={i} className="bldg" style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className="skyline__haze" style={{ opacity: haze }} />
              <div className="media__overlay">
                <p className="mono" style={{ fontSize: '0.68rem', color: 'rgba(242,247,255,.75)' }}>
                  SAME SMOKE — DIFFERENT CLOCK
                </p>
              </div>
            </div>
          </Reveal>

          <div className="air-cards">
            <Reveal delay={0.14}>
              <div className="glass card air-card">
                <div className="row" style={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <h3 style={{ margin: 0 }}>Dhaka, annual average</h3>
                  <span className="tag">
                    {air.dhaka.year}
                    {air.dhaka.approx ? ' · approx.' : ''}
                  </span>
                </div>
                <div className="mono" style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)', color: '#f97316', lineHeight: 1.1, marginTop: '0.4rem' }}>
                  ≈{air.dhaka.value}
                  <span style={{ fontSize: '0.36em', color: 'var(--muted)' }}> µg/m³ PM2.5</span>
                </div>
                <p className="muted" style={{ fontSize: '0.78rem', marginTop: '0.25rem' }}>
                  {air.dhaka.note}
                </p>
                <p className="mono" style={{ fontSize: '0.58rem', color: 'var(--faint)', marginTop: '0.4rem' }}>
                  {air.dhaka.source}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="glass card air-card">
                <h3>What makes it?</h3>
                <p style={{ fontSize: '0.82rem' }}>
                  Brick kilns, vehicle exhaust, road and construction dust, and the burning of solid fuel.
                  Cutting this pollution cools the climate and saves lives in the same decade.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </SectionShell>
  )
}
