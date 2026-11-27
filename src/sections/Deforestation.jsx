import { lazy, Suspense, useRef } from 'react'
import { Axe, RotateCcw } from 'lucide-react'
import SectionShell from '../components/ui/SectionShell'
import Reveal from '../components/ui/Reveal'
import CanvasBoundary from '../components/ui/CanvasBoundary'
import { deforestation } from '../data/content'
import { useStore } from '../store/useStore'
import { useNearViewport } from '../hooks/useNearViewport'
import { useInView } from '../hooks/useInView'
import { useMediaQuery } from '../hooks/useMediaQuery'

const ForestScene = lazy(() => import('../components/three/ForestScene'))

export default function Deforestation({ index }) {
  const cut = useStore((s) => s.forestCut)
  const setCut = useStore((s) => s.setForestCut)
  const holder = useRef(null)
  const near = useNearViewport(holder)
  const visible = useInView(holder)
  const mobile = useMediaQuery('(max-width: 700px)')

  if (mobile) {
    return (
      <SectionShell
        id="forest"
        index={index}
        theme="earth"
        kicker={deforestation.kicker}
        title={deforestation.title}
        message={deforestation.message}
        source={deforestation.sources}
        mobile
      >
        <div className="m-stack">
          <div
            ref={holder}
            className="m-media m-media--wide"
            role="img"
            aria-label={`Illustrative forest with ${Math.round((1 - cut) * 100)} percent cover remaining`}
          >
            {near ? (
              <CanvasBoundary>
                <Suspense fallback={null}>
                  <ForestScene active={visible} />
                </Suspense>
              </CanvasBoundary>
            ) : null}
            <span className="canvas-note">Illustrative forest</span>
            <div className="media__overlay">
              <p className="mono" style={{ fontSize: '0.64rem', color: 'rgba(242,247,255,.7)' }}>
                FOREST COVER <span style={{ color: 'var(--accent)' }}>{Math.round((1 - cut) * 100)}%</span>
                {cut > 0.05 ? ' · CARBON RELEASED' : ''}
              </p>
            </div>
          </div>

          <div className="m-actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => setCut(cut >= 0.95 ? 0 : Math.min(0.95, cut + 0.3))}
            >
              <Axe size={15} aria-hidden="true" />
              {cut >= 0.95 ? 'Clear again' : 'Cut the forest'}
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => setCut(0)}>
              <RotateCcw size={14} aria-hidden="true" />
              Regrow
            </button>
          </div>
          <p className="m-note">{Math.round(cut * 100)}% cleared</p>

          {deforestation.stats.map((s) => (
            <div key={s.label} className="glass card m-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem' }}>
                <div className="mono" style={{ fontSize: '2rem', lineHeight: 1, color: 'var(--accent)' }}>
                  {s.value}
                  <span style={{ fontSize: '0.42em', color: 'var(--muted)', letterSpacing: 0 }}> {s.unit}</span>
                </div>
                <span className="tag">{s.year}{s.approx ? ' · approx.' : ''}</span>
              </div>
              <p style={{ marginTop: '0.4rem' }}>{s.label}</p>
              <p className="muted" style={{ fontSize: '0.78rem', marginTop: '0.35rem' }}>{s.detail}</p>
              <p className="m-note" style={{ marginTop: '0.5rem' }}>{s.source}</p>
            </div>
          ))}
        </div>
      </SectionShell>
    )
  }

  return (
    <SectionShell
      id="forest"
      index={index}
      theme="earth"
      kicker={deforestation.kicker}
      title={deforestation.title}
      message={deforestation.message}
      source={deforestation.sources}
    >
      <div className="grid grid--2" style={{ alignItems: 'stretch' }}>
        <Reveal>
          <div ref={holder} className="media forest-frame">
            {near ? (
              <CanvasBoundary>
                <Suspense fallback={null}>
                  <ForestScene active={visible} />
                </Suspense>
              </CanvasBoundary>
            ) : null}
            <span className="canvas-note">Illustrative forest</span>
            <div className="media__overlay">
              <p className="mono" style={{ fontSize: '0.7rem', color: 'rgba(242,247,255,.7)' }}>
                FOREST COVER <span style={{ color: 'var(--accent)' }}>{Math.round((1 - cut) * 100)}%</span>
                {cut > 0.05 ? ' · CARBON RELEASED' : ''}
              </p>
            </div>
          </div>
          <div className="row" style={{ marginTop: '0.9rem' }}>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => setCut(cut >= 0.95 ? 0 : Math.min(0.95, cut + 0.3))}
            >
              <Axe size={15} aria-hidden="true" />
              {cut >= 0.95 ? 'Clear again' : 'Cut the forest'}
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => setCut(0)}>
              <RotateCcw size={14} aria-hidden="true" />
              Regrow
            </button>
            <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--faint)' }}>
              {Math.round(cut * 100)}% cleared
            </span>
          </div>
        </Reveal>

        <div className="stack">
          {deforestation.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="glass card">
                <div className="row" style={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div className="mono" style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.8rem)', lineHeight: 1, color: 'var(--accent)' }}>
                    {s.value}
                    <span style={{ fontSize: '0.42em', color: 'var(--muted)', letterSpacing: 0 }}> {s.unit}</span>
                  </div>
                  <span className="tag">
                    {s.year}
                    {s.approx ? ' · approx.' : ''}
                  </span>
                </div>
                <p style={{ marginTop: '0.4rem' }}>{s.label}</p>
                <p className="muted" style={{ fontSize: '0.78rem', marginTop: '0.35rem' }}>
                  {s.detail}
                </p>
                <p className="mono" style={{ fontSize: '0.6rem', color: 'var(--faint)', marginTop: '0.5rem' }}>
                  {s.source}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  )
}
