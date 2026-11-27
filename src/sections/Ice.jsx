import { useRef, useState } from 'react'
import SectionShell from '../components/ui/SectionShell'
import Reveal from '../components/ui/Reveal'
import Range from '../components/ui/Range'
import { StaticStat } from '../components/ui/Stat'
import { ice } from '../data/content'
import { useMediaQuery } from '../hooks/useMediaQuery'

export default function Ice({ index }) {
  const [melt, setMelt] = useState(0.35)
  const [reveal, setReveal] = useState(55)
  const zone = useRef(null)

  const scale = 0.32 + (1 - melt) * 0.68

  const onMove = (clientX) => {
    const el = zone.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setReveal(Math.min(96, Math.max(4, pct)))
  }
  const mobile = useMediaQuery('(max-width: 700px)')

  if (mobile) {
    return (
      <SectionShell
        id="ice"
        index={index}
        theme="heat"
        kicker={ice.kicker}
        title={ice.title}
        message={ice.message}
        source={ice.sources}
        mobile
      >
        <div className="m-ice-top">
          <div className="glass card m-card">
            <div className="ice-stage" role="img" aria-label={`Illustrative iceberg at ${Math.round(melt * 100)} percent melt`}>
              <div className="ice-water" aria-hidden="true" />
              <div
                className="iceberg"
                style={{ width: `${40 * scale}%`, height: `${70 * scale}%`, opacity: 0.45 + scale * 0.55 }}
                aria-hidden="true"
              >
                <div className="iceberg__top" />
              </div>
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className="ice-drip"
                  style={{
                    left: `${32 + i * 9}%`,
                    top: `${34 + (i % 3) * 8}%`,
                    height: `${8 + melt * 22}px`,
                    animationDelay: `${i * 0.35}s`,
                    opacity: 0.25 + melt * 0.75,
                  }}
                  aria-hidden="true"
                />
              ))}
              <div className="media__overlay">
                <p className="mono" style={{ fontSize: '0.62rem', color: 'rgba(242,247,255,.6)' }}>
                  ILLUSTRATIVE ICE LOSS · {Math.round(melt * 100)}%
                </p>
              </div>
            </div>
            <div style={{ marginTop: '1rem' }}>
              <Range
                id="melt-slider-mobile"
                label="Drag to melt"
                value={Math.round(melt * 100)}
                min={0}
                max={100}
                step={1}
                unit="%"
                onChange={(v) => setMelt(v / 100)}
                display={`${Math.round(melt * 100)}`}
              />
            </div>
          </div>

          <div className="glass card m-card">
            <div
              ref={zone}
              className="compare"
              role="img"
              aria-label={`Before and after glacier comparison, divider at ${Math.round(reveal)} percent`}
              onPointerMove={(e) => {
                if (e.buttons || e.pointerType !== 'mouse') onMove(e.clientX)
              }}
              onPointerDown={(e) => onMove(e.clientX)}
            >
              <div className="compare__before" aria-hidden="true">
                <div className="compare__glacier" />
              </div>
              <div className="compare__after" style={{ clipPath: `inset(0 0 0 ${reveal}%)` }} aria-hidden="true">
                <div className="compare__glacier compare__glacier--gone" />
              </div>
              <span className="compare__tag compare__tag--l">1985</span>
              <span className="compare__tag compare__tag--r">Today</span>
              <div className="compare__handle" style={{ left: `${reveal}%` }} aria-hidden="true" />
            </div>
            <div className="m-compare-tags" aria-hidden="true">
              <span>1985</span>
              <span>Today</span>
            </div>
            <div style={{ marginTop: '0.6rem' }}>
              <Range
                id="reveal-slider-mobile"
                label="Drag the divider"
                value={Math.round(reveal)}
                min={4}
                max={96}
                step={1}
                unit="%"
                onChange={setReveal}
                display={`${Math.round(reveal)}`}
              />
            </div>
            <p className="m-note" style={{ marginTop: '0.6rem' }}>
              An illustration of glacier retreat, not a photograph of a specific glacier.
            </p>
          </div>

          <div className="glass card m-card ice-hkh">
            <h3>{ice.hkh.title}</h3>
            <p style={{ fontSize: '0.86rem' }}>{ice.hkh.body}</p>
            <div className="ice-hkh__stat">
              <div className="bigstat" style={{ fontSize: '2.4rem' }}>{ice.hkh.stat}</div>
              <div className="m-note">{ice.hkh.statLabel}</div>
            </div>
          </div>
        </div>

        <div className="m-ice-stats" style={{ marginTop: '1rem' }}>
          {ice.stats.map((s) => (
            <div key={s.label} className="glass card m-card">
              <StaticStat value={s.value} unit={s.unit} label={s.label} meta={`${s.detail} · ${s.year}`} />
            </div>
          ))}
        </div>
      </SectionShell>
    )
  }

  return (
    <SectionShell
      id="ice"
      index={index}
      theme="heat"
      kicker={ice.kicker}
      title={ice.title}
      message={ice.message}
      source={ice.sources}
    >
      <div className="ice-top">
        <Reveal>
          <div className="glass card">
            <div className="ice-stage" role="img" aria-label={`Illustrative iceberg at ${Math.round(melt * 100)} percent melt`}>
              <div className="ice-water" aria-hidden="true" />
              <div
                className="iceberg"
                style={{ width: `${40 * scale}%`, height: `${70 * scale}%`, opacity: 0.45 + scale * 0.55 }}
                aria-hidden="true"
              >
                <div className="iceberg__top" />
              </div>
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className="ice-drip"
                  style={{
                    left: `${32 + i * 9}%`,
                    top: `${34 + (i % 3) * 8}%`,
                    height: `${8 + melt * 22}px`,
                    animationDelay: `${i * 0.35}s`,
                    opacity: 0.25 + melt * 0.75,
                  }}
                  aria-hidden="true"
                />
              ))}
              <div className="media__overlay">
                <p className="mono" style={{ fontSize: '0.68rem', color: 'rgba(242,247,255,.6)' }}>
                  ILLUSTRATIVE ICE LOSS · {Math.round(melt * 100)}%
                </p>
              </div>
            </div>
            <div style={{ marginTop: '1rem' }}>
              <Range
                id="melt-slider"
                label="Drag to melt"
                value={Math.round(melt * 100)}
                min={0}
                max={100}
                step={1}
                unit="%"
                onChange={(v) => setMelt(v / 100)}
                display={`${Math.round(melt * 100)}`}
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="glass card">
            <div
              ref={zone}
              className="compare"
              role="img"
              aria-label="Before and after comparison of a glacier"
              onPointerMove={(e) => {
                if (e.buttons || e.pointerType !== 'mouse') onMove(e.clientX)
              }}
              onPointerDown={(e) => onMove(e.clientX)}
            >
              <div className="compare__before" aria-hidden="true">
                <div className="compare__glacier" />
              </div>
              <div className="compare__after" style={{ clipPath: `inset(0 0 0 ${reveal}%)` }} aria-hidden="true">
                <div className="compare__glacier compare__glacier--gone" />
              </div>
              <span className="compare__tag compare__tag--l">1985</span>
              <span className="compare__tag compare__tag--r">Today</span>
              <div className="compare__handle" style={{ left: `${reveal}%` }} aria-hidden="true" />
            </div>
            <div style={{ marginTop: '0.9rem' }}>
              <Range
                id="reveal-slider"
                label="Drag the divider"
                value={Math.round(reveal)}
                min={4}
                max={96}
                step={1}
                unit="%"
                onChange={setReveal}
                display={`${Math.round(reveal)}`}
              />
            </div>
            <p className="muted" style={{ fontSize: '0.8rem', marginTop: '0.6rem' }}>
              An illustration of glacier retreat, not a photograph of a specific glacier.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="glass card ice-hkh">
            <h3>{ice.hkh.title}</h3>
            <p style={{ fontSize: '0.86rem' }}>{ice.hkh.body}</p>
            <div className="ice-hkh__stat">
              <div className="bigstat" style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.8rem)' }}>
                {ice.hkh.stat}
              </div>
              <div className="mono" style={{ fontSize: '0.62rem', color: 'var(--faint)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                {ice.hkh.statLabel}
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="grid grid--4 ice-stats" style={{ marginTop: '1.2rem' }}>
        {ice.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.05}>
            <div className="glass card">
              <StaticStat
                value={s.value}
                unit={s.unit}
                label={s.label}
                meta={`${s.detail} · ${s.year}`}
              />
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  )
}
