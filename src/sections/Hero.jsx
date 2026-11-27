import { lazy, Suspense, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import CanvasBoundary from '../components/ui/CanvasBoundary'
import { hero } from '../data/content'
import { useStore } from '../store/useStore'
import { useInView } from '../hooks/useInView'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { goToSection } from '../lib/nav'

const EarthGlobe = lazy(() => import('../components/three/EarthGlobe'))

const lines = ['OUR', 'BURNING', 'PLANET']

const lineVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.028, delayChildren: 0.08 } },
}

const letterVariants = {
  hidden: { opacity: 0, y: '0.42em', rotateX: -35 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Hero({ index }) {
  const booted = useStore((s) => s.booted)
  const holder = useRef(null)
  const visible = useInView(holder)
  const mobile = useMediaQuery('(max-width: 700px)')

  if (mobile) {
    return (
      <section id="hero" data-section data-index={index} data-theme="space" className="hero m-hero" aria-labelledby="hero-title">
        <div className="m-hero__inner">
          <p className="kicker">{hero.kicker}</p>
          <h1 id="hero-title" className="m-hero__title">
            {lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <p className="lead">{hero.subtitle}</p>
          <div ref={holder} className="m-media m-hero__globe" aria-hidden="true">
            <CanvasBoundary>
              <Suspense fallback={null}>
                <EarthGlobe active={visible} />
              </Suspense>
            </CanvasBoundary>
          </div>
          <div className="m-tag-row">
            <span className="tag">Climate change</span>
            <span className="tag">Rising seas</span>
            <span className="tag">Bangladesh on the frontline</span>
          </div>
          <button type="button" className="m-hero__cue" onClick={() => goToSection(1)} aria-label="Scroll to begin">
            <ArrowDown size={14} aria-hidden="true" />
            {hero.scrollCue}
          </button>
        </div>
      </section>
    )
  }

  return (
    <section
      id="hero"
      data-section
      data-index={index}
      data-theme="space"
      className="hero"
      aria-labelledby="hero-title"
    >
      <div ref={holder} className="hero__canvas" aria-hidden="true">
        <CanvasBoundary>
          <Suspense fallback={null}>
            <EarthGlobe active={visible} />
          </Suspense>
        </CanvasBoundary>
      </div>
      <div className="hero__vignette" aria-hidden="true" />

      <div className="hero__content">
        <motion.p
          className="kicker"
          initial={{ opacity: 0, y: 14 }}
          animate={booted ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          {hero.kicker}
        </motion.p>

        <h1 id="hero-title" className="hero__title" aria-label={hero.title}>
          {lines.map((line, li) => (
            <motion.span
              key={line}
              style={{ display: 'block' }}
              variants={lineVariants}
              initial="hidden"
              animate={booted ? 'show' : 'hidden'}
              aria-hidden="true"
            >
              {line.split('').map((ch, i) => (
                <motion.span
                  key={`${line}-${i}`}
                  className={`char ${line === 'BURNING' ? 'char--hot' : ''}`}
                  variants={letterVariants}
                >
                  {ch}
                </motion.span>
              ))}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="hero__sub"
          initial={{ opacity: 0, y: 18 }}
          animate={booted ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.75, duration: 0.7 }}
        >
          {hero.subtitle}
        </motion.p>

        <motion.div
          className="hero__meta"
          initial={{ opacity: 0 }}
          animate={booted ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.7 }}
        >
          <span className="tag">Climate change</span>
          <span className="tag">Rising seas</span>
          <span className="tag">Bangladesh on the frontline</span>
        </motion.div>
      </div>

      <button
        type="button"
        className="hero__cue"
        onClick={() => goToSection(1)}
        aria-label="Scroll to begin"
      >
        <span aria-hidden="true" />
        <ArrowDown size={13} aria-hidden="true" />
        {hero.scrollCue}
      </button>
    </section>
  )
}
