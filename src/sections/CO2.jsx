import { useState } from 'react'
import CountUp from 'react-countup'
import SectionShell from '../components/ui/SectionShell'
import Reveal from '../components/ui/Reveal'
import { co2 } from '../data/content'
import { useMediaQuery } from '../hooks/useMediaQuery'

const R = 54
const C = 2 * Math.PI * R

export default function CO2({ index }) {
  const [active, setActive] = useState(null)
  const mobile = useMediaQuery('(max-width: 700px)')
  const segments = co2.sectors.map((sector, i) => {
    const length = (sector.value / 100) * C
    const before = co2.sectors
      .slice(0, i)
      .reduce((sum, prev) => sum + (prev.value / 100) * C, 0)
    return { ...sector, length, offset: -before }
  })
  let acc = 0

  if (mobile) {
    return (
      <SectionShell
        id="co2"
        index={index}
        theme="smoke"
        kicker={co2.kicker}
        title={co2.title}
        message="From 278 parts per million before industrialisation to 424.7 today. That is not a forecast. It is a measurement."
        source={co2.sources}
        mobile
      >
        <div className="m-stack">
          <div className="glass card m-card">
            <div className="m-co2-ppm ppm">
              <CountUp end={co2.ppm.now} decimals={1} duration={2.8} enableScrollSpy scrollSpyOnce />
              <small>PPM CO₂</small>
            </div>
            <p className="muted" style={{ marginTop: '0.8rem' }}>
              Global marine-surface average, {co2.ppm.month}. Mauna Loa, the longest direct record,
              read {co2.ppm.maunaLoa} ppm in {co2.ppm.maunaLoaMonth}. Pre-industrial: {co2.ppm.preIndustrial} ppm.
            </p>
            <div className="compare-bars" aria-hidden="true">
              <div className="cbar">
                <span>Pre-industrial</span>
                <div className="cbar__track">
                  <div className="cbar__fill" style={{ width: `${(278 / 425) * 100}%`, background: '#64748b' }} />
                </div>
                <span className="cbar__val">278</span>
              </div>
              <div className="cbar">
                <span>Today</span>
                <div className="cbar__track">
                  <div className="cbar__fill" style={{ width: `${(424.7 / 425) * 100}%`, background: 'var(--accent)' }} />
                </div>
                <span className="cbar__val">424.7</span>
              </div>
            </div>
            <p className="m-note" style={{ marginTop: '0.8rem' }}>+53% SINCE THE PRE-INDUSTRIAL ERA</p>
          </div>

          <div className="glass card m-card">
            <svg
              className="m-co2-donut"
              viewBox="0 0 160 160"
              role="img"
              aria-label={`Global greenhouse gas emissions by sector, 2016: ${co2.sectors.map((s) => `${s.label} ${s.value}%`).join(', ')}`}
            >
              <circle cx="80" cy="80" r={R} fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="16" />
              {segments.map((s) => (
                <circle
                  key={s.label}
                  cx="80"
                  cy="80"
                  r={R}
                  fill="none"
                  stroke={s.color}
                  strokeWidth="18"
                  strokeDasharray={`${Math.max(0, s.length - 1.5)} ${C - s.length + 1.5}`}
                  strokeDashoffset={s.offset}
                  transform="rotate(-90 80 80)"
                  strokeLinecap="butt"
                />
              ))}
              <text x="80" y="76" textAnchor="middle" fill="#f2f7ff" fontFamily="JetBrains Mono, monospace" fontSize="17">
                100%
              </text>
              <text x="80" y="90" textAnchor="middle" fill="rgba(242,247,255,.45)" fontFamily="JetBrains Mono, monospace" fontSize="6.5" letterSpacing="1">
                OF GLOBAL GHG
              </text>
            </svg>

            <div className="m-legend">
              {co2.sectors.map((s) => (
                <div key={s.label} className="m-legend__row">
                  <span className="legend__sw" style={{ background: s.color }} aria-hidden="true" />
                  <span className="legend__name">{s.label}</span>
                  <span className="legend__val">{s.value}%</span>
                  <span className="m-legend__note">{s.note}</span>
                </div>
              ))}
            </div>
            <p className="m-note" style={{ marginTop: '1rem' }}>{co2.sectorsNote}</p>
          </div>
        </div>
      </SectionShell>
    )
  }

  return (
    <SectionShell
      id="co2"
      index={index}
      theme="smoke"
      kicker={co2.kicker}
      title={co2.title}
      message="From 278 parts per million before industrialisation to 424.7 today. That is not a forecast. It is a measurement."
      source={co2.sources}
    >
      <div className="grid co2-grid" style={{ gap: '1.4rem' }}>
        <Reveal>
          <div className="glass card" style={{ padding: 'clamp(1.2rem, 3vw, 2.4rem)' }}>
            <div className="ppm">
              <CountUp end={co2.ppm.now} decimals={1} duration={2.8} enableScrollSpy scrollSpyOnce />
              <small>PPM CO₂</small>
            </div>
            <p className="muted" style={{ marginTop: '0.8rem', maxWidth: '60ch' }}>
              Global marine-surface average, {co2.ppm.month}. Mauna Loa, the longest direct record,
              read {co2.ppm.maunaLoa} ppm in {co2.ppm.maunaLoaMonth}. Pre-industrial: {co2.ppm.preIndustrial} ppm.
            </p>
            <div className="compare-bars" aria-hidden="true">
              <div className="cbar">
                <span>Pre-industrial</span>
                <div className="cbar__track">
                  <div className="cbar__fill" style={{ width: `${(278 / 425) * 100}%`, background: '#64748b' }} />
                </div>
                <span className="cbar__val">278</span>
              </div>
              <div className="cbar">
                <span>Today</span>
                <div className="cbar__track">
                  <div className="cbar__fill" style={{ width: `${(424.7 / 425) * 100}%`, background: 'var(--accent)' }} />
                </div>
                <span className="cbar__val">424.7</span>
              </div>
            </div>
            <p className="mono" style={{ fontSize: '0.7rem', color: 'var(--faint)', marginTop: '0.8rem' }}>
              +53% SINCE THE PRE-INDUSTRIAL ERA
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass card">
            <div className="donut-wrap">
              <svg className="donut" viewBox="0 0 160 160" role="img" aria-label="Global greenhouse gas emissions by sector, 2016">
                <circle cx="80" cy="80" r={R} fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="16" />
                {co2.sectors.map((s) => {
                  const len = (s.value / 100) * C
                  const el = (
                    <circle
                      key={s.label}
                      cx="80"
                      cy="80"
                      r={R}
                      fill="none"
                      stroke={s.color}
                      strokeWidth={active && active !== s.label ? 12 : 18}
                      strokeDasharray={`${Math.max(0, len - 1.5)} ${C - len + 1.5}`}
                      strokeDashoffset={-acc}
                      transform="rotate(-90 80 80)"
                      strokeLinecap="butt"
                      className={active && active !== s.label ? 'is-dim' : ''}
                      onMouseEnter={() => setActive(s.label)}
                      onMouseLeave={() => setActive(null)}
                    />
                  )
                  acc += len
                  return el
                })}
                <text x="80" y="76" textAnchor="middle" fill="#f2f7ff" fontFamily="JetBrains Mono, monospace" fontSize="17">
                  100%
                </text>
                <text x="80" y="90" textAnchor="middle" fill="rgba(242,247,255,.45)" fontFamily="JetBrains Mono, monospace" fontSize="6.5" letterSpacing="1">
                  OF GLOBAL GHG
                </text>
              </svg>

              <div className="legend">
                {co2.sectors.map((s) => (
                  <div
                    key={s.label}
                    className="legend__row"
                    onMouseEnter={() => setActive(s.label)}
                    onMouseLeave={() => setActive(null)}
                  >
                    <span className="legend__sw" style={{ background: s.color }} aria-hidden="true" />
                    <span className="legend__name">{s.label}</span>
                    <span className="legend__val">{s.value}%</span>
                    {active === s.label && <span className="legend__note">{s.note}</span>}
                  </div>
                ))}
              </div>
            </div>
            <p className="mono" style={{ fontSize: '0.68rem', color: 'var(--faint)', marginTop: '1rem' }}>
              {co2.sectorsNote}
            </p>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  )
}
