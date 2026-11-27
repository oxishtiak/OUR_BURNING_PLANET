import { lazy, Suspense, useRef } from 'react'
import SectionShell from '../components/ui/SectionShell'
import Reveal from '../components/ui/Reveal'
import Range from '../components/ui/Range'
import CanvasBoundary from '../components/ui/CanvasBoundary'
import { seaLevel } from '../data/content'
import { useStore } from '../store/useStore'
import { useNearViewport } from '../hooks/useNearViewport'
import { useInView } from '../hooks/useInView'
import { seaLevelExposure } from '../lib/climate'
import { useMediaQuery } from '../hooks/useMediaQuery'

const SeaLevelScene = lazy(() => import('../components/three/SeaLevelScene'))

export default function SeaLevel({ index }) {
  const level = useStore((s) => s.seaLevel)
  const setLevel = useStore((s) => s.setSeaLevel)
  const holder = useRef(null)
  const near = useNearViewport(holder)
  const visible = useInView(holder)
  const exposure = seaLevelExposure(level)
  const mobile = useMediaQuery('(max-width: 700px)')

  if (mobile) {
    return (
      <SectionShell
        id="sea"
        index={index}
        theme="ocean"
        kicker={seaLevel.kicker}
        title={seaLevel.title}
        message={seaLevel.message}
        source={seaLevel.sources}
        mobile
      >
        <div className="m-sea-top">
          <div
            ref={holder}
            className="m-media m-media--wide"
            role="img"
            aria-label={`Illustrative coastline with ${level.toFixed(1)} metres of sea level rise`}
          >
            {near ? (
              <CanvasBoundary>
                <Suspense fallback={null}>
                  <SeaLevelScene active={visible} />
                </Suspense>
              </CanvasBoundary>
            ) : null}
            <span className="canvas-note">Illustrative coastline</span>
            <div className="media__overlay">
              <p className="mono" style={{ fontSize: '0.65rem', color: 'rgba(242,247,255,.7)' }}>
                SEA LEVEL +{level.toFixed(1)} m
              </p>
            </div>
          </div>

          <div className="glass card m-card">
            <Range
              id="sea-slider-mobile"
              label={seaLevel.slider.label}
              value={level}
              min={seaLevel.slider.min}
              max={seaLevel.slider.max}
              step={seaLevel.slider.step}
              unit={seaLevel.slider.unit}
              onChange={setLevel}
              display={level.toFixed(1)}
            />
            <div className="m-ice-stats" style={{ marginTop: '1rem' }}>
              <div className="readout">
                <div className="readout__value">{exposure.landPct}%</div>
                <div className="readout__label">of Bangladesh&apos;s land area at risk</div>
              </div>
              <div className="readout">
                <div className="readout__value">{Math.round(exposure.peopleM)}M</div>
                <div className="readout__label">people in that zone today</div>
              </div>
              <div className="readout">
                <div className="readout__value">+{level.toFixed(1)}m</div>
                <div className="readout__label">illustrative rise</div>
              </div>
            </div>
            <p className="muted" style={{ fontSize: '0.8rem', marginTop: '0.9rem' }}>
              {seaLevel.riskNote}
            </p>
          </div>

          <div className="glass card m-card">
            <div className="m-sea-facts">
              {seaLevel.facts.map((f) => (
                <div key={f.label}>
                  <div className="mono sea-fact__value" style={{ color: 'var(--accent)' }}>
                    {f.value}
                    <span style={{ fontSize: '0.55em', color: 'var(--muted)' }}> {f.unit}</span>
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: '0.2rem', lineHeight: 1.4 }}>{f.label}</div>
                </div>
              ))}
            </div>
            <p className="m-note" style={{ marginTop: '0.9rem' }}>{seaLevel.bangladeshRisk.note}</p>
          </div>
        </div>
      </SectionShell>
    )
  }

  return (
    <SectionShell
      id="sea"
      index={index}
      theme="ocean"
      kicker={seaLevel.kicker}
      title={seaLevel.title}
      message={seaLevel.message}
      source={seaLevel.sources}
    >
      <div className="grid grid--2" style={{ alignItems: 'stretch' }}>
        <Reveal>
          <div ref={holder} className="media" style={{ minHeight: 440 }}>
            {near ? (
              <CanvasBoundary>
                <Suspense fallback={null}>
                  <SeaLevelScene active={visible} />
                </Suspense>
              </CanvasBoundary>
            ) : null}
            <span className="canvas-note">Illustrative coastline</span>
            <div className="media__overlay">
              <p className="mono" style={{ fontSize: '0.7rem', color: 'rgba(242,247,255,.7)' }}>
                SEA LEVEL +{level.toFixed(1)} m
              </p>
            </div>
          </div>
        </Reveal>

        <div className="stack">
          <Reveal delay={0.08}>
            <div className="glass card">
              <Range
                id="sea-slider"
                label={seaLevel.slider.label}
                value={level}
                min={seaLevel.slider.min}
                max={seaLevel.slider.max}
                step={seaLevel.slider.step}
                unit={seaLevel.slider.unit}
                onChange={setLevel}
                display={level.toFixed(1)}
              />
              <div className="sea-readout">
                <div className="readout">
                  <div className="readout__value">{exposure.landPct}%</div>
                  <div className="readout__label">of Bangladesh&apos;s land area at risk</div>
                </div>
                <div className="readout">
                  <div className="readout__value">{Math.round(exposure.peopleM)}M</div>
                  <div className="readout__label">people in that zone today</div>
                </div>
                <div className="readout">
                  <div className="readout__value">+{level.toFixed(1)}m</div>
                  <div className="readout__label">illustrative rise</div>
                </div>
              </div>
              <p className="muted" style={{ fontSize: '0.8rem', marginTop: '0.9rem' }}>
                {seaLevel.riskNote}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="glass card">
              <div className="grid" style={{ gridTemplateColumns: '1fr 1fr 1fr', gap: '0.6rem' }}>
                {seaLevel.facts.map((f) => (
                  <div key={f.label}>
                    <div className="mono sea-fact__value" style={{ color: 'var(--accent)' }}>
                      {f.value}
                      <span style={{ fontSize: '0.55em', color: 'var(--muted)' }}> {f.unit}</span>
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: '0.2rem', lineHeight: 1.4 }}>{f.label}</div>
                  </div>
                ))}
              </div>
              <p className="mono" style={{ fontSize: '0.62rem', color: 'var(--faint)', marginTop: '0.9rem' }}>
                {seaLevel.bangladeshRisk.note}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  )
}
