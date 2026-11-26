import { useEffect } from 'react'
import Loader from './components/layout/Loader'
import Cursor from './components/layout/Cursor'
import Navbar from './components/layout/Navbar'
import ProgressRail from './components/layout/ProgressRail'
import PresenterHUD from './components/layout/PresenterHUD'
import NotesPanel from './components/layout/NotesPanel'
import Overview from './components/layout/Overview'
import { useLenis } from './hooks/useLenis'
import { useSectionTracking } from './hooks/useScrollProgress'
import { usePresenterKeys } from './hooks/usePresenterKeys'
import { registerQuizAnswers } from './store/useStore'
import { quiz, meta, sections } from './data/content'

import Hero from './sections/Hero'
import Intro from './sections/Intro'
import Greenhouse from './sections/Greenhouse'
import CO2 from './sections/CO2'
import Temperature from './sections/Temperature'
import Ice from './sections/Ice'
import SeaLevel from './sections/SeaLevel'
import Bangladesh from './sections/Bangladesh'
import Deforestation from './sections/Deforestation'
import Plastic from './sections/Plastic'
import Air from './sections/Air'
import Solutions from './sections/Solutions'
import Calculator from './sections/Calculator'
import Quiz from './sections/Quiz'
import Outro from './sections/Outro'

registerQuizAnswers(quiz.questions.map((q) => q.answer))

export default function App() {
  useLenis()
  useSectionTracking()
  usePresenterKeys()

  useEffect(() => {
    document.title = `${meta.title} — ${meta.subtitle}`
  }, [])

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Loader />
      <Cursor />
      <div className="grain" aria-hidden="true" />

      <Navbar />
      <ProgressRail />
      <PresenterHUD />
      <NotesPanel />
      <Overview />

      <main id="main">
        <Hero index={0} />
        <Intro index={1} />
        <Greenhouse index={2} />
        <CO2 index={3} />
        <Temperature index={4} />
        <Ice index={5} />
        <SeaLevel index={6} />
        <Bangladesh index={7} />
        <Deforestation index={8} />
        <Plastic index={9} />
        <Air index={10} />
        <Solutions index={11} />
        <Calculator index={12} />
        <Quiz index={13} />
        <Outro index={14} />
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <span>
            {meta.title} · data cutoff {meta.dataCutoff} · baseline {meta.baseline}
          </span>
          <span>
            {sections.length} sections · press <kbd className="kbd">P</kbd> for presenter mode
          </span>
        </div>
      </footer>
    </div>
  )
}
