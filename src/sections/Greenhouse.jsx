import SectionShell from '../components/ui/SectionShell'
import Reveal from '../components/ui/Reveal'
import Range from '../components/ui/Range'
import { greenhouse } from '../data/content'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useStore } from '../store/useStore'

export default function Greenhouse({ index }) {
  const gas = useStore((s) => s.greenhouse)
  const setGas = useStore((s) => s.setGreenhouse)

  const t = Math.min(1, Math.max(0, (gas - 280) / (600 - 280)))
  const blanketHeight = 8 + t * 30
  const heatOpacity = 0.08 + t * 0.8
  const therm = 16 + t * 78
  const mobile = useMediaQuery('(max-width: 700px)')

  if (mobile) {
    return (
      <SectionShell
        id="greenhouse"
        index={index}
        theme="smoke"
        kicker={greenhouse.kicker}
        title={greenhouse.title}
        message={greenhouse.message}
        source={greenhouse.sources}
        mobile
      >
        <div className="m-stack">
          <div className="gh__stage m-gh__stage" role="img" aria-label={`Greenhouse diagram at ${gas} parts per million`}>
            <div className="gh__sun" aria-hidden="true" />
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="gh__ray"
                style={{
                  left: `${18 + i * 7}%`,
                  top: '20%',
                  transform: `rotate(${18 + i * 9}deg)`,
                  animationDelay: `${i * 0.4}s`,
                }}
                aria-hidden="true"
              />
            ))}
            <div className="gh__earth" style={{ filter: `saturate(${1 + t * 0.9}) hue-rotate(${-t * 22}deg) brightness(${1 + t * 0.12})` }} aria-hidden="true" />
            <div className="gh__heat" style={{ opacity: heatOpacity }} aria-hidden="true" />
            <div
              className="gh__blanket"
              style={{ height: blanketHeight, opacity: 0.3 + t * 0.7, filter: `blur(${2 + t * 5}px)` }}
              aria-hidden="true"
            />
            <div className="gh__therm" aria-hidden="true">
              <span style={{ height: `${therm}%` }} />
            </div>
            <div className="media__overlay">
              <p className="mono" style={{ fontSize: '0.62rem', color: 'rgba(242,247,255,.6)' }}>
                GAS LAYER <span style={{ color: 'var(--accent)' }}>{gas} ppm CO₂e</span> · PRE-INDUSTRIAL 278
              </p>
            </div>
          </div>

          <div className="glass card m-card">
            <Range
              id="gh-slider-mobile"
              label={greenhouse.slider.label}
              value={gas}
              min={greenhouse.slider.min}
              max={greenhouse.slider.max}
              step={greenhouse.slider.step}
              unit="ppm"
              onChange={setGas}
              display={gas}
            />
            <p className="muted" style={{ fontSize: '0.82rem', marginTop: '0.6rem' }}>
              More gas, thicker blanket: less heat escapes, the surface warms, and the thermometer rises.
            </p>
          </div>

          <div className="m-gas-grid">
            {greenhouse.gases.map((g) => (
              <div key={g.formula} className="gas-card" style={{ '--card-color': g.color }}>
                <div className="gas-card__formula">{g.formula}</div>
                <div className="gas-card__name">{g.name}</div>
                <div className="gas-card__warming">{g.warming}</div>
                <div className="gas-card__name" style={{ marginTop: '0.3rem' }}>
                  Lifetime: {g.lifetime}
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionShell>
    )
  }

  return (
    <SectionShell
      id="greenhouse"
      index={index}
      theme="smoke"
      kicker={greenhouse.kicker}
      title={greenhouse.title}
      message={greenhouse.message}
      source={greenhouse.sources}
    >
      <div className="gh">
        <Reveal>
          <div className="gh__stage" role="img" aria-label={`Greenhouse diagram at ${gas} parts per million`}>
            <div className="gh__sun" aria-hidden="true" />
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="gh__ray"
                style={{
                  left: `${18 + i * 7}%`,
                  top: '20%',
                  transform: `rotate(${18 + i * 9}deg)`,
                  animationDelay: `${i * 0.4}s`,
                }}
                aria-hidden="true"
              />
            ))}
            <div className="gh__earth" style={{ filter: `saturate(${1 + t * 0.9}) hue-rotate(${-t * 22}deg) brightness(${1 + t * 0.12})` }} aria-hidden="true" />
            <div className="gh__heat" style={{ opacity: heatOpacity }} aria-hidden="true" />
            <div
              className="gh__blanket"
              style={{
                height: blanketHeight,
                opacity: 0.3 + t * 0.7,
                filter: `blur(${2 + t * 5}px)`,
              }}
              aria-hidden="true"
            />
            <div className="gh__therm" aria-hidden="true">
              <span style={{ height: `${therm}%` }} />
            </div>
            <div className="media__overlay">
              <p className="mono" style={{ fontSize: '0.7rem', color: 'rgba(242,247,255,.55)' }}>
                GAS LAYER <span style={{ color: 'var(--accent)' }}>{gas} ppm CO₂e</span> · PRE-INDUSTRIAL 278
              </p>
            </div>
          </div>
        </Reveal>

        <div className="stack">
          <Reveal delay={0.08}>
            <div className="glass card">
              <Range
                id="gh-slider"
                label={greenhouse.slider.label}
                value={gas}
                min={greenhouse.slider.min}
                max={greenhouse.slider.max}
                step={greenhouse.slider.step}
                unit="ppm"
                onChange={setGas}
                display={gas}
              />
              <p className="muted" style={{ fontSize: '0.82rem', marginTop: '0.6rem' }}>
                More gas, thicker blanket: less heat escapes, the surface warms, and the thermometer rises.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="gh__gas">
              {greenhouse.gases.map((g) => (
                <div key={g.formula} className="gas-card" style={{ '--card-color': g.color }}>
                  <div className="gas-card__formula">{g.formula}</div>
                  <div className="gas-card__name">{g.name}</div>
                  <div className="gas-card__warming">{g.warming}</div>
                  <div className="gas-card__name" style={{ marginTop: '0.3rem' }}>
                    Lifetime: {g.lifetime}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  )
}
