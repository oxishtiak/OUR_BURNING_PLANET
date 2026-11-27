import { useState } from 'react'
import SectionShell from '../components/ui/SectionShell'
import Reveal from '../components/ui/Reveal'
import Range from '../components/ui/Range'
import { bangladesh } from '../data/content'
import { useMediaQuery } from '../hooks/useMediaQuery'

/* Approximate national outline in a 400×500 box — schematic, not a survey. */
const OUTLINE =
  'M 34 6 L 66 22 L 84 46 L 112 36 L 150 104 L 210 112 L 268 116 L 322 118 L 346 132 L 366 176 L 330 196 L 296 214 L 280 250 L 268 268 L 300 300 L 322 344 L 344 404 L 350 470 L 342 486 L 322 452 L 306 408 L 296 372 L 268 336 L 246 350 L 222 372 L 198 396 L 176 386 L 152 372 L 128 366 L 104 358 L 88 330 L 80 292 L 74 260 L 58 224 L 44 196 L 26 170 L 18 142 L 26 112 L 20 86 L 30 60 Z'

const LABELS = {
  north: { dx: 11, dy: -6, anchor: 'start' },
  haor: { dx: -11, dy: -6, anchor: 'end' },
  dhaka: { dx: 11, dy: 4, anchor: 'start' },
  barisal: { dx: -11, dy: -6, anchor: 'end' },
  coast: { dx: 11, dy: -8, anchor: 'start' },
  sundarbans: { dx: 11, dy: 12, anchor: 'start' },
}

export default function Bangladesh({ index }) {
  const [selected, setSelected] = useState('sundarbans')
  const [flood, setFlood] = useState(35)
  const region = bangladesh.regions.find((r) => r.id === selected) ?? bangladesh.regions[0]
  const max = Math.max(bangladesh.comparison.world, bangladesh.comparison.bangladesh)
  const mobile = useMediaQuery('(max-width: 700px)')

  if (mobile) {
    return (
      <SectionShell
        id="bangladesh"
        index={index}
        theme="ocean"
        kicker={bangladesh.kicker}
        title={bangladesh.title}
        message={bangladesh.message}
        source={bangladesh.sources}
        mobile
      >
        <div className="m-stack">
          <div className="glass card m-card">
            <div className="m-bd-map" role="img" aria-label={`Schematic map of Bangladesh, flood overlay at ${flood} percent`}>
              <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                <rect width="400" height="500" fill="rgba(255,255,255,.02)" />
                <path d={OUTLINE} className="bd__outline" />
                <path d={OUTLINE} className="bd__flood" style={{ fill: '#0ea5e9', opacity: flood / 180 }} />
                <path d="M 86 250 C 150 258 214 268 300 292" className="bd__river" />
                <path d="M 168 100 C 186 176 204 236 238 318" className="bd__river" />
                <path d="M 250 120 C 256 200 266 296 288 396" className="bd__river" />
                {bangladesh.regions.map((r) => (
                  <circle
                    key={r.id}
                    cx={(r.x / 100) * 400}
                    cy={(r.y / 100) * 500}
                    r={selected === r.id ? 11 : 7}
                    fill="var(--accent)"
                    stroke="#04070f"
                    strokeWidth="2"
                  />
                ))}
              </svg>
              <span className="canvas-note">Schematic — not to scale</span>
            </div>

            <div className="m-region-list" role="group" aria-label="Climate regions">
              {bangladesh.regions.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  className={`m-region-btn ${selected === r.id ? 'is-on' : ''}`}
                  onClick={() => setSelected(r.id)}
                  aria-pressed={selected === r.id}
                >
                  {r.name}
                </button>
              ))}
            </div>

            <div style={{ marginTop: '1rem' }}>
              <Range
                id="flood-slider-mobile"
                label="Flood overlay"
                value={flood}
                min={0}
                max={100}
                step={1}
                unit="%"
                onChange={setFlood}
                display={`${flood}`}
              />
            </div>
          </div>

          <div className="glass card m-card bd__panel" aria-live="polite">
            <h3>{region.name}</h3>
            <p className="bd__places">{region.places}</p>
            <p style={{ color: 'var(--accent)', fontWeight: 500, marginBottom: '0.5rem' }}>{region.threat}</p>
            <p>{region.body}</p>
            <div className="m-stack" style={{ marginTop: '0.75rem', gap: '0.6rem' }}>
              <div>
                <strong>Real events</strong>
                <p style={{ fontSize: '0.86rem' }}>{region.events}</p>
              </div>
              <div>
                <strong>Adaptation</strong>
                <p style={{ fontSize: '0.86rem' }}>{region.adaptation}</p>
              </div>
            </div>
          </div>

          <div className="m-bd-duo">
            <div className="glass card m-card">
              <span className="tag">Key projection</span>
              <div style={{ marginTop: '0.5rem' }}>
                <span className="mono" style={{ fontSize: '2.4rem', lineHeight: 1, color: 'var(--accent)' }}>
                  {bangladesh.keyStat.value}
                </span>
                <span className="muted"> {bangladesh.keyStat.unit}</span>
              </div>
              <p style={{ fontSize: '0.82rem', marginTop: '0.35rem' }}>{bangladesh.keyStat.label}</p>
              <p className="muted" style={{ fontSize: '0.72rem', marginTop: '0.4rem' }}>{bangladesh.keyStat.detail}</p>
            </div>

            <div className="glass card m-card">
              <h3 style={{ marginBottom: '0.2rem' }}>Who caused it?</h3>
              <p className="muted" style={{ fontSize: '0.78rem' }}>
                Territorial fossil CO₂ per person, {bangladesh.comparison.year}.
              </p>
              <div className="compare-bars" aria-hidden="true">
                <div className="cbar">
                  <span>Bangladesh</span>
                  <div className="cbar__track">
                    <div className="cbar__fill" style={{ width: `${(bangladesh.comparison.bangladesh / max) * 100}%`, background: '#34d399' }} />
                  </div>
                  <span className="cbar__val">{bangladesh.comparison.bangladesh} t</span>
                </div>
                <div className="cbar">
                  <span>World</span>
                  <div className="cbar__track">
                    <div className="cbar__fill" style={{ width: `${(bangladesh.comparison.world / max) * 100}%`, background: '#f97316' }} />
                  </div>
                  <span className="cbar__val">{bangladesh.comparison.world} t</span>
                </div>
              </div>
              <p className="m-note" style={{ marginTop: '0.7rem' }}>{bangladesh.comparison.source}</p>
            </div>
          </div>
        </div>
      </SectionShell>
    )
  }

  return (
    <SectionShell
      id="bangladesh"
      index={index}
      theme="ocean"
      kicker={bangladesh.kicker}
      title={bangladesh.title}
      message={bangladesh.message}
      source={bangladesh.sources}
    >
      <div className="bd">
        <Reveal>
          <div className="bd__map">
            <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Schematic map of Bangladesh with clickable climate regions">
              <defs>
                <linearGradient id="floodGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.7" />
                </linearGradient>
                <pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse">
                  <path d="M 26 0 L 0 0 0 26" fill="none" stroke="rgba(255,255,255,.05)" strokeWidth="1" />
                </pattern>
              </defs>

              <rect width="400" height="500" fill="url(#grid)" />
              <path d={OUTLINE} className="bd__outline" />
              <path d={OUTLINE} className="bd__flood" style={{ fill: 'url(#floodGrad)', opacity: flood / 100 }} />

              <path d="M 86 250 C 150 258 214 268 300 292" className="bd__river" />
              <path d="M 168 100 C 186 176 204 236 238 318" className="bd__river" />
              <path d="M 250 120 C 256 200 266 296 288 396" className="bd__river" />
              <path d="M 128 140 C 142 200 150 250 158 320" className="bd__river" strokeWidth="1" />

              {bangladesh.regions.map((r) => {
                const cx = (r.x / 100) * 400
                const cy = (r.y / 100) * 500
                const label = LABELS[r.id] ?? { dx: 11, dy: 4, anchor: 'start' }
                return (
                  <g
                    key={r.id}
                    className={`region ${selected === r.id ? 'is-on' : ''}`}
                    onClick={() => setSelected(r.id)}
                    role="button"
                    tabIndex={0}
                    aria-label={r.name}
                    aria-pressed={selected === r.id}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setSelected(r.id)
                      }
                    }}
                  >
                    <circle cx={cx} cy={cy} r={selected === r.id ? 9 : 6} />
                    <text x={cx + label.dx} y={cy + label.dy} textAnchor={label.anchor}>
                      {r.name.toUpperCase()}
                    </text>
                  </g>
                )
              })}
            </svg>
            <span className="canvas-note">Schematic — not to scale</span>
            <div style={{ position: 'absolute', left: '0.9rem', right: '0.9rem', bottom: '0.9rem' }}>
              <Range
                id="flood-slider"
                label="Flood overlay"
                value={flood}
                min={0}
                max={100}
                step={1}
                unit="%"
                onChange={setFlood}
                display={`${flood}`}
              />
            </div>
          </div>
        </Reveal>

        <div className="stack">
          <Reveal delay={0.08}>
            <div className="glass card bd__panel" aria-live="polite">
              <h3>{region.name}</h3>
              <p className="bd__places">{region.places}</p>
              <p style={{ color: 'var(--accent)', fontWeight: 500, marginBottom: '0.5rem' }}>{region.threat}</p>
              <p>{region.body}</p>
              <div className="bd__meta">
                <div>
                  <strong>Real events</strong>
                  <p style={{ fontSize: '0.86rem' }}>{region.events}</p>
                </div>
                <div>
                  <strong>Adaptation</strong>
                  <p style={{ fontSize: '0.86rem' }}>{region.adaptation}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="bd__duo">
            <Reveal delay={0.14}>
              <div className="glass card">
                <span className="tag">Key projection</span>
                <div className="row" style={{ alignItems: 'baseline', gap: '0.5rem', marginTop: '0.5rem' }}>
                  <span className="mono" style={{ fontSize: 'clamp(2rem, 3.4vw, 2.9rem)', lineHeight: 1, color: 'var(--accent)' }}>
                    {bangladesh.keyStat.value}
                  </span>
                  <span className="muted">{bangladesh.keyStat.unit}</span>
                </div>
                <p style={{ fontSize: '0.82rem', marginTop: '0.35rem' }}>{bangladesh.keyStat.label}</p>
                <p className="muted" style={{ fontSize: '0.72rem', marginTop: '0.4rem' }}>
                  {bangladesh.keyStat.detail}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="glass card">
                <h3 style={{ marginBottom: '0.2rem' }}>Who caused it?</h3>
                <p className="muted" style={{ fontSize: '0.78rem' }}>
                  Territorial fossil CO₂ per person, {bangladesh.comparison.year}.
                </p>
                <div className="compare-bars">
                  <div className="cbar">
                    <span>Bangladesh</span>
                    <div className="cbar__track">
                      <div className="cbar__fill" style={{ width: `${(bangladesh.comparison.bangladesh / max) * 100}%`, background: '#34d399' }} />
                    </div>
                    <span className="cbar__val">{bangladesh.comparison.bangladesh} t</span>
                  </div>
                  <div className="cbar">
                    <span>World</span>
                    <div className="cbar__track">
                      <div className="cbar__fill" style={{ width: `${(bangladesh.comparison.world / max) * 100}%`, background: '#f97316' }} />
                    </div>
                    <span className="cbar__val">{bangladesh.comparison.world} t</span>
                  </div>
                </div>
                <p className="mono" style={{ fontSize: '0.58rem', color: 'var(--faint)', marginTop: '0.7rem' }}>
                  {bangladesh.comparison.source}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </SectionShell>
  )
}
