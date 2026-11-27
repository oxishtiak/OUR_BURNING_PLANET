import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Atom,
  Bus,
  ChevronLeft,
  ChevronRight,
  Gauge,
  Recycle,
  RotateCw,
  Sprout,
  Sun,
  Trees,
  Waves,
  Wind,
} from 'lucide-react'
import SectionShell from '../components/ui/SectionShell'
import Reveal from '../components/ui/Reveal'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { solutions } from '../data/content'

const ICONS = {
  sun: Sun,
  wind: Wind,
  waves: Waves,
  atom: Atom,
  gauge: Gauge,
  bus: Bus,
  trees: Trees,
  sprout: Sprout,
  recycle: Recycle,
}

export default function Solutions({ index }) {
  const cards = solutions.cards
  const [offset, setOffset] = useState(0)
  const [flipped, setFlipped] = useState([])
  const drag = useRef(null)
  const swipeStart = useRef(null)
  const moved = useRef(false)
  const mobile = useMediaQuery('(max-width: 700px)')
  const [vw, setVw] = useState(typeof window === 'undefined' ? 1280 : window.innerWidth)

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const angleStep = 360 / cards.length
  const radius = vw < 700 ? 235 : vw < 1100 ? 300 : 360

  const activeIndex = useMemo(() => {
    const mod = Math.round(offset) % cards.length
    return mod < 0 ? mod + cards.length : mod
  }, [offset, cards.length])

  const shift = (delta) => setOffset((o) => o + delta)

  const toggleFlip = (i) =>
    setFlipped((f) => (f.includes(i) ? f.filter((x) => x !== i) : [...f, i]))

  const onPointerDown = (e) => {
    drag.current = { x: e.clientX, start: offset }
    moved.current = false
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }

  const onPointerMove = (e) => {
    if (!drag.current) return
    const dx = e.clientX - drag.current.x
    if (Math.abs(dx) > 6) moved.current = true
    setOffset(drag.current.start - dx / 110)
  }

  const onPointerUp = () => {
    if (!drag.current) return
    drag.current = null
    setOffset((o) => Math.round(o))
  }

  const onMobilePointerDown = (e) => {
    swipeStart.current = e.clientX
    moved.current = false
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }
  const onMobilePointerMove = (e) => {
    if (swipeStart.current === null) return
    if (Math.abs(e.clientX - swipeStart.current) > 45) moved.current = true
  }
  const onMobilePointerUp = (e) => {
    if (swipeStart.current === null) return
    const dx = e.clientX - swipeStart.current
    swipeStart.current = null
    if (Math.abs(dx) > 45) shift(dx < 0 ? 1 : -1)
    window.setTimeout(() => {
      moved.current = false
    }, 0)
  }

  if (mobile) {
    const card = cards[activeIndex]
    const Icon = ICONS[card.icon] ?? Sun
    const isFlipped = flipped.includes(activeIndex)

    return (
      <SectionShell
        id="solutions"
        index={index}
        theme="hope"
        kicker={solutions.kicker}
        title={solutions.title}
        message={solutions.message}
        source={solutions.sources}
      >
        <Reveal>
          <div className="m-solutions">
            <div className="m-solutions__top">
              <span className="tag">Swipe or tap arrows · tap card to flip</span>
              <div className="m-solutions__controls">
                <button type="button" className="btn btn--sm" onClick={() => shift(-1)} aria-label="Previous solution">
                  <ChevronLeft size={15} aria-hidden="true" />
                </button>
                <span className="m-solutions__counter" aria-live="polite">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(cards.length).padStart(2, '0')}
                </span>
                <button type="button" className="btn btn--sm" onClick={() => shift(1)} aria-label="Next solution">
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              className="m-spinner"
              onPointerDown={onMobilePointerDown}
              onPointerMove={onMobilePointerMove}
              onPointerUp={onMobilePointerUp}
              onPointerCancel={onMobilePointerUp}
              aria-roledescription="carousel"
              aria-label="Climate solutions"
            >
              <button
                type="button"
                className={`m-solution-card ${isFlipped ? 'is-flipped' : ''}`}
                onClick={() => {
                  if (!moved.current) toggleFlip(activeIndex)
                }}
                aria-pressed={isFlipped}
                aria-label={`${card.title} — activate for the Bangladesh example`}
              >
                <div className="m-solution-card__face">
                  <div>
                    <span className="m-solution-card__icon">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h3>{card.title}</h3>
                    <p>{card.blurb}</p>
                  </div>
                  <div>
                    <span className="mono" style={{ fontSize: '0.62rem', color: 'var(--accent)', letterSpacing: '0.08em' }}>
                      {card.impact}
                    </span>
                    <span className="m-solution-card__flip-hint">
                      <RotateCw size={10} aria-hidden="true" /> Flip for Bangladesh
                    </span>
                  </div>
                </div>
                <div className="m-solution-card__face m-solution-card__face--back" aria-hidden={!isFlipped}>
                  <div>
                    <span className="mono" style={{ fontSize: '0.6rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)' }}>
                      In Bangladesh
                    </span>
                    <h3 style={{ marginTop: '0.5rem' }}>{card.title}</h3>
                    <p>{card.bangladesh}</p>
                  </div>
                  <span className="mono" style={{ fontSize: '0.6rem', color: 'rgba(242,247,255,.45)' }}>
                    {card.impact}
                  </span>
                </div>
              </button>
            </div>
            <p className="m-solutions__hint">Nine levers · none of them requires a new invention</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="policy-strip">
            {solutions.policy.map((p) => (
              <div key={p.title} className="glass card card--tight">
                <div className="mono" style={{ fontSize: '0.6rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)' }}>
                  {p.title}
                </div>
                <p style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>{p.body}</p>
              </div>
            ))}
          </div>
          <p className="mono" style={{ fontSize: '0.64rem', color: 'var(--faint)', marginTop: '1rem', maxWidth: '90ch' }}>
            {solutions.solarNote}
          </p>
        </Reveal>
      </SectionShell>
    )
  }

  return (
    <SectionShell
      id="solutions"
      index={index}
      theme="hope"
      kicker={solutions.kicker}
      title={solutions.title}
      message={solutions.message}
      source={solutions.sources}
    >
      <Reveal>
        <div className="solutions-top">
          <span className="tag">Drag to rotate · click a card to flip</span>
          <div className="row">
            <button type="button" className="btn btn--sm" onClick={() => shift(-1)} aria-label="Previous solution">
              <ChevronLeft size={15} aria-hidden="true" />
            </button>
            <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--faint)' }}>
              {String(activeIndex + 1).padStart(2, '0')} / {String(cards.length).padStart(2, '0')}
            </span>
            <button type="button" className="btn btn--sm" onClick={() => shift(1)} aria-label="Next solution">
              <ChevronRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </Reveal>

      <div
        className="carousel"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        aria-roledescription="carousel"
        aria-label="Climate solutions"
      >
        <div className="carousel__stage">
          {cards.map((card, i) => {
            const angle = (i - offset) * angleStep
            const rad = (angle * Math.PI) / 180
            const front = Math.cos(rad) > 0.15
            const Icon = ICONS[card.icon] ?? Sun
            return (
              <div
                key={card.title}
                className={`sol-card ${flipped.includes(i) ? 'is-flipped' : ''}`}
                style={{
                  transform: `translate(-50%, -50%) rotateY(${angle}deg) translateZ(${radius}px)`,
                  opacity: front ? 1 : 0,
                  pointerEvents: front ? 'auto' : 'none',
                }}
              >
                <button
                  type="button"
                  className="sol-card__face"
                  onClick={() => {
                    if (!moved.current) toggleFlip(i)
                  }}
                  aria-pressed={flipped.includes(i)}
                  aria-label={`${card.title} — activate for the Bangladesh example`}
                  tabIndex={front ? 0 : -1}
                  style={{ textAlign: 'left', cursor: 'pointer' }}
                >
                  <div>
                    <span className="sol-card__icon">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <h3 style={{ marginTop: '0.8rem' }}>{card.title}</h3>
                    <p>{card.blurb}</p>
                  </div>
                  <div>
                    <p className="mono" style={{ fontSize: '0.6rem', color: 'var(--accent)', letterSpacing: '0.08em' }}>
                      {card.impact}
                    </p>
                    <span className="mono" style={{ fontSize: '0.58rem', color: 'rgba(242,247,255,.4)', display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 6 }}>
                      <RotateCw size={10} aria-hidden="true" /> Flip for Bangladesh
                    </span>
                  </div>
                </button>

                <div className="sol-card__face sol-card__face--back" aria-hidden={!flipped.includes(i)}>
                  <div>
                    <p className="mono" style={{ fontSize: '0.6rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)' }}>
                      In Bangladesh
                    </p>
                    <h3 style={{ marginTop: '0.5rem' }}>{card.title}</h3>
                    <p>{card.bangladesh}</p>
                  </div>
                  <p className="mono" style={{ fontSize: '0.58rem', color: 'rgba(242,247,255,.45)' }}>
                    {card.impact}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <p className="carousel__hint">Nine levers · none of them requires a new invention</p>

      <Reveal delay={0.1}>
        <div className="policy-strip">
          {solutions.policy.map((p) => (
            <div key={p.title} className="glass card card--tight">
              <div className="mono" style={{ fontSize: '0.6rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)' }}>
                {p.title}
              </div>
              <p style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>{p.body}</p>
            </div>
          ))}
        </div>
        <p className="mono" style={{ fontSize: '0.64rem', color: 'var(--faint)', marginTop: '1rem', maxWidth: '90ch' }}>
          {solutions.solarNote}
        </p>
      </Reveal>
    </SectionShell>
  )
}
