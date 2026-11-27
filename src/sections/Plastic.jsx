import { lazy, Suspense, useRef } from 'react'
import { Waves } from 'lucide-react'
import SectionShell from '../components/ui/SectionShell'
import Reveal from '../components/ui/Reveal'
import CanvasBoundary from '../components/ui/CanvasBoundary'
import { plastic } from '../data/content'
import { useStore } from '../store/useStore'
import { useNearViewport } from '../hooks/useNearViewport'
import { useInView } from '../hooks/useInView'
import { useMediaQuery } from '../hooks/useMediaQuery'

const PlasticScene = lazy(() => import('../components/three/PlasticScene'))

export default function Plastic({ index }) {
  const cleaned = useStore((s) => s.cleaned)
  const setCleaned = useStore((s) => s.setCleaned)
  const holder = useRef(null)
  const near = useNearViewport(holder)
  const visible = useInView(holder)
  const mobile = useMediaQuery('(max-width: 700px)')

  if (mobile) {
    return (
      <SectionShell
        id="plastic"
        index={index}
        theme="earth"
        kicker={plastic.kicker}
        title={plastic.title}
        message={plastic.message}
        source={plastic.sources}
        mobile
      >
        <div className="m-stack">
          <div
            ref={holder}
            className="m-media m-media--wide"
            role="img"
            aria-label={cleaned ? 'Illustrative reef with debris removed' : 'Illustrative reef with debris in the water column'}
          >
            {near ? (
              <CanvasBoundary>
                <Suspense fallback={null}>
                  <PlasticScene active={visible} />
                </Suspense>
              </CanvasBoundary>
            ) : null}
            <span className="canvas-note">Illustrative reef</span>
            <div className="media__overlay">
              <p className="mono" style={{ fontSize: '0.64rem', color: 'rgba(242,247,255,.7)' }}>
                {cleaned ? 'DEBRIS REMOVED — THE SOURCE REMAINS' : 'DEBRIS IN THE WATER COLUMN'}
              </p>
            </div>
          </div>

          <div className="m-actions">
            <button type="button" className="btn btn--primary" onClick={() => setCleaned(!cleaned)}>
              <Waves size={15} aria-hidden="true" />
              {cleaned ? 'Put the waste back' : 'Clean the water'}
            </button>
          </div>
          <p className="m-note">
            {cleaned ? 'Clean-up removes litter, not the tap.' : 'Clean-ups matter — but they treat the symptom.'}
          </p>

          {plastic.stats.map((s) => (
            <div key={s.label} className="glass card m-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem' }}>
                <div className="mono plastic-side__value" style={{ lineHeight: 1, color: 'var(--accent)' }}>
                  {s.value}
                  <span style={{ fontSize: '0.42em', color: 'var(--muted)', letterSpacing: 0 }}> {s.unit}</span>
                </div>
                <span className="tag">{s.year}</span>
              </div>
              <p style={{ marginTop: '0.3rem' }}>{s.label}</p>
              <p className="muted" style={{ fontSize: '0.76rem', marginTop: '0.25rem' }}>{s.detail}</p>
            </div>
          ))}

          <div className="glass card m-card">
            <div className="m-path">
              {plastic.path.map((p, i) => (
                <div key={p.title} className="path__step">
                  <span className="path__num mono">{String(i + 1).padStart(2, '0')}</span>
                  <strong>{p.title}</strong>
                  <span className="muted">{p.body}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>
    )
  }

  return (
    <SectionShell
      id="plastic"
      index={index}
      theme="earth"
      kicker={plastic.kicker}
      title={plastic.title}
      message={plastic.message}
      source={plastic.sources}
    >
      <div className="grid grid--2" style={{ alignItems: 'stretch' }}>
        <Reveal>
          <div ref={holder} className="media" style={{ minHeight: 400 }}>
            {near ? (
              <CanvasBoundary>
                <Suspense fallback={null}>
                  <PlasticScene active={visible} />
                </Suspense>
              </CanvasBoundary>
            ) : null}
            <span className="canvas-note">Illustrative reef</span>
            <div className="media__overlay">
              <p className="mono" style={{ fontSize: '0.7rem', color: 'rgba(242,247,255,.7)' }}>
                {cleaned ? 'DEBRIS REMOVED — THE SOURCE REMAINS' : 'DEBRIS IN THE WATER COLUMN'}
              </p>
            </div>
          </div>
          <div className="row" style={{ marginTop: '0.9rem' }}>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => setCleaned(!cleaned)}
            >
              <Waves size={15} aria-hidden="true" />
              {cleaned ? 'Put the waste back' : 'Clean the water'}
            </button>
            <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--faint)', maxWidth: '30ch' }}>
              {cleaned ? 'Clean-up removes litter, not the tap.' : 'Clean-ups matter — but they treat the symptom.'}
            </span>
          </div>
        </Reveal>

        <div className="stack plastic-side">
          {plastic.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="glass card">
                <div className="row" style={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div className="mono plastic-side__value" style={{ lineHeight: 1, color: 'var(--accent)' }}>
                    {s.value}
                    <span style={{ fontSize: '0.42em', color: 'var(--muted)', letterSpacing: 0 }}> {s.unit}</span>
                  </div>
                  <span className="tag">{s.year}</span>
                </div>
                <p style={{ marginTop: '0.3rem' }}>{s.label}</p>
                <p className="muted" style={{ fontSize: '0.76rem', marginTop: '0.25rem' }}>
                  {s.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={0.2}>
        <div className="glass card" style={{ marginTop: '1.1rem' }}>
          <div className="path path--four">
            {plastic.path.map((p, i) => (
              <div key={p.title} className="path__step">
                <span className="path__num mono">{String(i + 1).padStart(2, '0')}</span>
                <strong>{p.title}</strong>
                <span className="muted">{p.body}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </SectionShell>
  )
}
