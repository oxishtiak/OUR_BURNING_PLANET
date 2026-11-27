import SectionShell from '../components/ui/SectionShell'
import Reveal from '../components/ui/Reveal'
import Parallax from '../components/ui/Parallax'
import { Stat } from '../components/ui/Stat'
import { intro } from '../data/content'
import { useMediaQuery } from '../hooks/useMediaQuery'

export default function Intro({ index }) {
  const mobile = useMediaQuery('(max-width: 700px)')

  if (mobile) {
    return (
      <SectionShell
        id="intro"
        index={index}
        theme="space"
        kicker={intro.kicker}
        title={intro.title}
        message={intro.message}
        source={intro.sources}
        mobile
      >
        <div className="m-grid-2" style={{ marginTop: '0.5rem' }}>
          {intro.stats.map((s) => (
            <div key={s.label} className="glass card m-card">
              <Stat
                value={s.value}
                decimals={s.decimals}
                suffix={s.suffix}
                label={s.label}
                meta={`${s.year}${s.approx ? ' · approx.' : ''}`}
              />
            </div>
          ))}
        </div>
      </SectionShell>
    )
  }

  return (
    <SectionShell
      id="intro"
      index={index}
      theme="space"
      kicker={intro.kicker}
      title={intro.title}
      message={intro.message}
      source={intro.sources}
      className=""
    >
      <Parallax speed={0.12} className="mountains" style={{ opacity: 0.4 }}>
        <svg viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 340 L180 210 L300 280 L460 140 L620 300 L760 230 L900 330 L1080 190 L1220 290 L1360 230 L1440 300 L1440 400 L0 400 Z" fill="#0b3b66" />
          <path d="M0 380 L140 300 L320 350 L500 260 L700 360 L880 300 L1050 370 L1240 310 L1440 360 L1440 400 L0 400 Z" fill="#04121f" />
        </svg>
      </Parallax>

      <Parallax speed={0.26} className="clouds" style={{ inset: 0 }}>
        <div className="cloud" style={{ left: '12%', top: '18%', width: 220, height: 90 }} />
        <div className="cloud" style={{ right: '8%', top: '34%', width: 300, height: 110 }} />
      </Parallax>

      <div className="grid grid--4" style={{ marginTop: '1rem' }}>
        {intro.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06}>
            <div className="glass card">
              <Stat
                value={s.value}
                decimals={s.decimals}
                suffix={s.suffix}
                label={s.label}
                meta={`${s.year}${s.approx ? ' · approx.' : ''}`}
              />
            </div>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  )
}
