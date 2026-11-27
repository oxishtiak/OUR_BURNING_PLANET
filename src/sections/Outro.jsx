import { useMemo } from 'react'
import { Check, Star } from 'lucide-react'
import SectionShell from '../components/ui/SectionShell'
import Reveal from '../components/ui/Reveal'
import { pledge, sources } from '../data/content'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useStore } from '../store/useStore'

function Starfield() {
  const stars = useMemo(
    () =>
      Array.from({ length: 46 }, (_, i) => {
        const r = (n) => {
          const v = Math.sin((i + 3) * n * 21.17) * 15731.743
          return v - Math.floor(v)
        }
        return {
          left: `${r(1) * 100}%`,
          top: `${r(2) * 100}%`,
          delay: `${r(4) * 3}s`,
          scale: 0.6 + r(6) * 0.9,
        }
      }),
    [],
  )
  return (
    <div className="starfield" aria-hidden="true">
      {stars.map((s, i) => (
        <i
          key={i}
          style={{
            left: s.left,
            top: s.top,
            animationDelay: s.delay,
            transform: `scale(${s.scale})`,
          }}
        />
      ))}
    </div>
  )
}

export default function Outro({ index }) {
  const pledges = useStore((s) => s.pledges)
  const togglePledge = useStore((s) => s.togglePledge)
  const count = pledges.length
  const mobile = useMediaQuery('(max-width: 700px)')

  if (mobile) {
    return (
      <SectionShell
        id="outro"
        index={index}
        theme="night"
        kicker={pledge.kicker}
        title={pledge.title}
        message={pledge.message}
        source={pledge.sources}
        className="outro"
        mobile
      >
        <Starfield />
        <div className="glass card m-card" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem' }}>
            <h3 style={{ margin: 0, fontSize: '1rem' }}>Pick one thing. Then do it for ten years.</h3>
            <span className="mono" style={{ fontSize: '0.62rem', color: 'var(--accent)' }}>{count} pledged</span>
          </div>
          <div className="m-pledges" style={{ marginTop: '1rem' }}>
            {pledge.options.map((o) => {
              const on = pledges.includes(o.id)
              return (
                <button
                  key={o.id}
                  type="button"
                  className={`pledge ${on ? 'is-on' : ''}`}
                  aria-pressed={on}
                  onClick={() => togglePledge(o.id)}
                >
                  {on ? <Check size={14} className="pledge__star" aria-hidden="true" /> : <Star size={14} className="pledge__star" aria-hidden="true" />}
                  {o.label}
                </button>
              )
            })}
          </div>
          <p className="m-note" style={{ marginTop: '1rem' }}>YOUR PLEDGES ARE SAVED ON THIS DEVICE ONLY</p>
        </div>

        <div style={{ marginTop: '2rem', position: 'relative', zIndex: 2 }}>
          <p className="big-line">There is no <em>Planet B.</em></p>
          <p className="lead" style={{ marginTop: '1rem' }}>{pledge.outro.sub}</p>
        </div>

        <details className="sources-details" style={{ position: 'relative', zIndex: 2, marginTop: '2rem' }}>
          <summary>
            <span className="mono">Sources &amp; method — all {sources.length} references</span>
          </summary>
          <div className="m-sources">
            {sources.map((s) => (
              <div key={s.title} className="source-item">
                <a href={s.url} target="_blank" rel="noreferrer noopener">{s.org} — {s.title}</a>
                <span>{s.year} · {s.note}</span>
              </div>
            ))}
          </div>
        </details>
        <p className="m-note" style={{ marginTop: '1rem' }}>{pledge.outro.credits}</p>
      </SectionShell>
    )
  }

  return (
    <SectionShell
      id="outro"
      index={index}
      theme="night"
      kicker={pledge.kicker}
      title={pledge.title}
      message={pledge.message}
      source={pledge.sources}
      className="outro"
    >
      <Starfield />

      <Reveal>
        <div className="glass card" style={{ position: 'relative', zIndex: 2 }}>
          <div className="row" style={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
            <h3 style={{ fontSize: 'clamp(1.1rem, 2vw, 1.4rem)' }}>Pick one thing. Then do it for ten years.</h3>
            <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--accent)' }}>
              {count} pledged
            </span>
          </div>
          <div className="pledges">
            {pledge.options.map((o) => {
              const on = pledges.includes(o.id)
              return (
                <button
                  key={o.id}
                  type="button"
                  className={`pledge ${on ? 'is-on' : ''}`}
                  aria-pressed={on}
                  onClick={() => togglePledge(o.id)}
                >
                  {on ? <Check size={14} className="pledge__star" aria-hidden="true" /> : <Star size={14} className="pledge__star" aria-hidden="true" />}
                  {o.label}
                </button>
              )
            })}
          </div>
          <p className="mono" style={{ fontSize: '0.62rem', color: 'var(--faint)', marginTop: '1rem' }}>
            YOUR PLEDGES ARE SAVED ON THIS DEVICE ONLY
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.12}>
        <div style={{ marginTop: 'clamp(2rem, 6vh, 4rem)' }}>
          <p className="big-line">
            There is no <em>Planet B.</em>
          </p>
          <p className="lead" style={{ marginTop: '1rem' }}>
            {pledge.outro.sub}
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.2}>
        <details className="sources-details">
          <summary>
            <span className="mono">Sources &amp; method — all {sources.length} references</span>
          </summary>
          <div className="sources-list">
            {sources.map((s) => (
              <div key={s.title} className="source-item">
                <a href={s.url} target="_blank" rel="noreferrer noopener">
                  {s.org} — {s.title}
                </a>
                <span>
                  {s.year} · {s.note}
                </span>
              </div>
            ))}
          </div>
        </details>
        <p className="mono" style={{ fontSize: '0.62rem', color: 'var(--faint)', marginTop: '1rem' }}>
          {pledge.outro.credits}
        </p>
      </Reveal>
    </SectionShell>
  )
}
