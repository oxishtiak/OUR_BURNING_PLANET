import { useMemo } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw, TreePine } from 'lucide-react'
import SectionShell from '../components/ui/SectionShell'
import Reveal from '../components/ui/Reveal'
import { calculator, bangladesh } from '../data/content'
import { useStore } from '../store/useStore'
import { computeFootprint, treesFor } from '../lib/climate'
import { useMediaQuery } from '../hooks/useMediaQuery'

const CHOICES = {
  transport: [
    { value: 'car', label: 'Mostly drive', patch: { carKm: 180, busKm: 0, motorbikeKm: 0 } },
    { value: 'mix', label: 'A mix', patch: { carKm: 70, busKm: 40, motorbikeKm: 20 } },
    { value: 'transit', label: 'Bus, train, cycle', patch: { carKm: 10, busKm: 90, motorbikeKm: 0 } },
    { value: 'walk', label: 'Mostly on foot', patch: { carKm: 0, busKm: 5, motorbikeKm: 0 } },
  ],
  home: [
    { value: 'high', label: 'Over 500 kWh', patch: { electricityKwh: 600 } },
    { value: 'mid', label: '250–500 kWh', patch: { electricityKwh: 350 } },
    { value: 'low', label: 'Under 250 kWh', patch: { electricityKwh: 150 } },
    { value: 'tiny', label: 'Very little / off-grid', patch: { electricityKwh: 60 } },
  ],
  diet: [
    { value: 'meat', label: 'Meat most days' },
    { value: 'mixed', label: 'Mixed' },
    { value: 'veg', label: 'Vegetarian' },
    { value: 'vegan', label: 'Vegan' },
  ],
  stuff: [
    { value: 'high', label: 'A lot' },
    { value: 'medium', label: 'Average' },
    { value: 'low', label: 'Little' },
  ],
  flights: [
    { value: '0', label: 'Never', patch: { flights: 0 } },
    { value: '1', label: 'Once a year', patch: { flights: 1 } },
    { value: '2', label: 'Twice a year', patch: { flights: 2 } },
    { value: '4', label: 'Four or more', patch: { flights: 4 } },
  ],
}

function stepPatch(id, choice) {
  if (id === 'diet') return { diet: choice.value }
  if (id === 'stuff') return { shopping: choice.value }
  return choice.patch ?? {}
}

function isChosen(id, input, choice) {
  if (id === 'diet') return input.diet === choice.value
  if (id === 'stuff') return input.shopping === choice.value
  if (id === 'transport') {
    if (choice.value === 'car') return input.carKm >= 150
    if (choice.value === 'mix') return input.carKm >= 50 && input.carKm < 150
    if (choice.value === 'transit') return input.carKm < 50 && input.busKm >= 60
    return input.carKm < 5 && input.busKm < 20
  }
  if (id === 'home') {
    if (choice.value === 'high') return input.electricityKwh >= 500
    if (choice.value === 'mid') return input.electricityKwh >= 250 && input.electricityKwh < 500
    if (choice.value === 'low') return input.electricityKwh >= 100 && input.electricityKwh < 250
    return input.electricityKwh < 100
  }
  return String(input.flights) === choice.value
}

export default function Calculator({ index }) {
  const input = useStore((s) => s.calcInput)
  const setInput = useStore((s) => s.setCalcInput)
  const step = useStore((s) => s.calcStep)
  const setStep = useStore((s) => s.setCalcStep)

  const result = useMemo(() => computeFootprint(input), [input])
  const total = result.total
  const trees = treesFor(total)
  const max = Math.max(bangladesh.comparison.world, total, 1)
  const current = calculator.steps[step] ?? calculator.steps[0]
  const choices = CHOICES[current.id]
  const isLast = step >= calculator.steps.length - 1
  const mobile = useMediaQuery('(max-width: 700px)')

  if (mobile) {
    return (
      <SectionShell
        id="calculator"
        index={index}
        theme="hope"
        kicker={calculator.kicker}
        title={calculator.title}
        message={calculator.message}
        source={calculator.sources}
        mobile
      >
        <div className="m-stack">
          <div className="glass card m-card">
            <div className="calc__step">Step {step + 1} of {calculator.steps.length}</div>
            <h3 className="calc__q">{current.title}</h3>
            <p className="calc__hint">{current.hint}</p>
            <div className="m-chip-row" role="group" aria-label={current.title}>
              {choices.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  className={`chip ${isChosen(current.id, input, c) ? 'is-on' : ''}`}
                  aria-pressed={isChosen(current.id, input, c)}
                  onClick={() => setInput(stepPatch(current.id, c))}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <div className="m-actions" style={{ marginTop: '1rem' }}>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setStep(Math.max(0, step - 1))}
                disabled={step === 0}
              >
                <ArrowLeft size={15} aria-hidden="true" />
                Back
              </button>
              <button type="button" className="btn btn--primary" onClick={() => setStep(isLast ? 0 : step + 1)}>
                {isLast ? 'Start again' : 'Next'}
                {isLast ? <RotateCcw size={15} aria-hidden="true" /> : <ArrowRight size={15} aria-hidden="true" />}
              </button>
            </div>
          </div>

          <div className="glass card m-card" aria-live="polite">
            <span className="tag">Your rough footprint</span>
            <div className="footprint m-footprint" style={{ marginTop: '0.5rem' }}>
              {total.toFixed(2)}
              <small> tonnes CO₂e / year</small>
            </div>
            <div className="compare-bars" style={{ marginTop: '1rem' }} aria-hidden="true">
              <div className="cbar">
                <span>You</span>
                <div className="cbar__track">
                  <div className="cbar__fill" style={{ width: `${(total / max) * 100}%`, background: 'var(--accent)' }} />
                </div>
                <span className="cbar__val">{total.toFixed(2)} t</span>
              </div>
              <div className="cbar">
                <span>World average</span>
                <div className="cbar__track">
                  <div className="cbar__fill" style={{ width: `${(bangladesh.comparison.world / max) * 100}%`, background: '#f97316' }} />
                </div>
                <span className="cbar__val">{bangladesh.comparison.world} t</span>
              </div>
              <div className="cbar">
                <span>Bangladesh</span>
                <div className="cbar__track">
                  <div className="cbar__fill" style={{ width: `${(bangladesh.comparison.bangladesh / max) * 100}%`, background: '#34d399' }} />
                </div>
                <span className="cbar__val">{bangladesh.comparison.bangladesh} t</span>
              </div>
            </div>
            <p className="muted" style={{ fontSize: '0.78rem', marginTop: '0.8rem' }}>{calculator.reference.note}</p>

            <h3 style={{ fontSize: '0.95rem', marginTop: '1rem' }}>Your three biggest levers</h3>
            {result.topActions.length > 0 ? (
              <ul className="actions">
                {result.topActions.map((a, i) => (
                  <li key={a.key}>
                    <b className="mono">{String(i + 1).padStart(2, '0')}</b>
                    <span>{a.label}</span>
                    <b className="mono">−{a.saving.toFixed(2)} t</b>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted" style={{ fontSize: '0.85rem', marginTop: '0.6rem' }}>
                Pick a few answers to see where the tonnes come from.
              </p>
            )}
            <p className="m-note" style={{ marginTop: '1rem', color: 'var(--accent)' }}>
              <TreePine size={13} aria-hidden="true" /> ≈ {trees} tree-years to absorb this
            </p>
            <p className="m-note" style={{ marginTop: '0.8rem' }}>
              Indicative factors: 0.17 kg CO₂e per car-km, 0.55 kg per kWh, 250 kg per return short-haul flight.
              Diet and shopping bands are rounded. This is a teaching estimate, not an audit.
            </p>
          </div>
        </div>
      </SectionShell>
    )
  }

  return (
    <SectionShell
      id="calculator"
      index={index}
      theme="hope"
      kicker={calculator.kicker}
      title={calculator.title}
      message={calculator.message}
      source={calculator.sources}
    >
      <div className="calc">
        <Reveal>
          <div className="glass card">
            <div className="calc__step">
              Step {step + 1} of {calculator.steps.length}
            </div>
            <h3 className="calc__q">{current.title}</h3>
            <p className="calc__hint">{current.hint}</p>

            <div className="row" role="group" aria-label={current.title}>
              {choices.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  className={`chip ${isChosen(current.id, input, c) ? 'is-on' : ''}`}
                  aria-pressed={isChosen(current.id, input, c)}
                  onClick={() => setInput(stepPatch(current.id, c))}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="calc__nav">
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setStep(Math.max(0, step - 1))}
                disabled={step === 0}
              >
                <ArrowLeft size={15} aria-hidden="true" />
                Back
              </button>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => setStep(isLast ? 0 : step + 1)}
              >
                {isLast ? (
                  <>
                    <RotateCcw size={15} aria-hidden="true" />
                    Start again
                  </>
                ) : (
                  <>
                    Next
                    <ArrowRight size={15} aria-hidden="true" />
                  </>
                )}
              </button>
            </div>

            <div className="divider" />
            <p className="mono" style={{ fontSize: '0.62rem', color: 'var(--faint)', lineHeight: 1.6 }}>
              Indicative factors: 0.17 kg CO₂e per car-km, 0.55 kg per kWh, 250 kg per return short-haul flight.
              Diet and shopping bands are rounded. This is a teaching estimate, not an audit.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass card calc__result" aria-live="polite">
            <span className="tag">Your rough footprint</span>
            <div className="footprint" style={{ marginTop: '0.5rem' }}>
              {total.toFixed(2)}
              <small> tonnes CO₂e / year</small>
            </div>

            <div className="compare-bars" style={{ marginTop: '1.2rem' }}>
              <div className="cbar">
                <span>You</span>
                <div className="cbar__track">
                  <div className="cbar__fill" style={{ width: `${(total / max) * 100}%`, background: 'var(--accent)' }} />
                </div>
                <span className="cbar__val">{total.toFixed(2)} t</span>
              </div>
              <div className="cbar">
                <span>World average</span>
                <div className="cbar__track">
                  <div className="cbar__fill" style={{ width: `${(bangladesh.comparison.world / max) * 100}%`, background: '#f97316' }} />
                </div>
                <span className="cbar__val">{bangladesh.comparison.world} t</span>
              </div>
              <div className="cbar">
                <span>Bangladesh</span>
                <div className="cbar__track">
                  <div className="cbar__fill" style={{ width: `${(bangladesh.comparison.bangladesh / max) * 100}%`, background: '#34d399' }} />
                </div>
                <span className="cbar__val">{bangladesh.comparison.bangladesh} t</span>
              </div>
            </div>

            <p className="muted" style={{ fontSize: '0.78rem', marginTop: '0.8rem' }}>
              {calculator.reference.note}
            </p>

            <div className="divider" />

            <h3 style={{ fontSize: '0.95rem' }}>Your three biggest levers</h3>
            {result.topActions.length > 0 ? (
              <ul className="actions">
                {result.topActions.map((a, i) => (
                  <li key={a.key}>
                    <b className="mono">{String(i + 1).padStart(2, '0')}</b>
                    <span>{a.label}</span>
                    <b className="mono">−{a.saving.toFixed(2)} t</b>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted" style={{ fontSize: '0.85rem', marginTop: '0.6rem' }}>
                Pick a few answers to see where the tonnes come from.
              </p>
            )}

            <p className="mono" style={{ fontSize: '0.66rem', color: 'var(--accent)', marginTop: '1rem', display: 'flex', gap: 6, alignItems: 'center' }}>
              <TreePine size={13} aria-hidden="true" /> ≈ {trees} tree-years to absorb this
            </p>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  )
}
