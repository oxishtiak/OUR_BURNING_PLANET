import { useEffect } from 'react'
import { Check, RotateCcw, X } from 'lucide-react'
import SectionShell from '../components/ui/SectionShell'
import Reveal from '../components/ui/Reveal'
import { quiz } from '../data/content'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useStore } from '../store/useStore'

function Confetti() {
  const pieces = Array.from({ length: 26 }, (_, i) => {
    const r = (n) => {
      const v = Math.sin((i + 1) * n * 12.9898) * 43758.5453
      return v - Math.floor(v)
    }
    return {
      left: `${r(1) * 100}%`,
      delay: `${r(3) * 0.4}s`,
      duration: `${1.3 + r(5) * 0.9}s`,
      color: ['#2dd4bf', '#fde047', '#34d399', '#f97316', '#7dd3fc'][i % 5],
      rotate: `${r(7) * 360}deg`,
    }
  })

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p, i) => (
        <i
          key={i}
          style={{
            left: p.left,
            background: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
            transform: `rotate(${p.rotate})`,
          }}
        />
      ))}
    </div>
  )
}

export default function Quiz({ index }) {
  const state = useStore((s) => s.quiz)
  const answer = useStore((s) => s.answerQuiz)
  const advance = useStore((s) => s.advanceQuiz)
  const reset = useStore((s) => s.resetQuiz)

  const total = quiz.questions.length
  const question = quiz.questions[Math.min(state.index, total - 1)]
  const answered = state.answered

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.target?.tagName === 'INPUT' || e.target?.tagName === 'TEXTAREA') return
      if (/^[1-4]$/.test(e.key) && !answered && !state.done) {
        answer(Number(e.key) - 1)
      } else if ((e.key === 'Enter' || e.key === ' ') && answered) {
        e.preventDefault()
        advance()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [answered, state.done, answer, advance])

  const mobile = useMediaQuery('(max-width: 700px)')

  if (mobile) {
    return (
      <SectionShell
        id="quiz"
        index={index}
        theme="hope"
        kicker={quiz.kicker}
        title={quiz.title}
        message={quiz.message}
        source={quiz.sources}
        full
        mobile
      >
        <div className="m-quiz">
          {state.done ? (
            <div className="glass card m-card">
              <div className="score" style={{ flexDirection: 'column', textAlign: 'center' }}>
                <div className="score__ring m-score-ring" style={{ '--pct': (state.score / total) * 100 }}>
                  <span>{state.score}/{total}</span>
                </div>
                <h3 style={{ fontSize: '1.5rem', marginTop: '1rem' }}>
                  {state.score >= 7 ? 'That landed.' : state.score >= 5 ? 'Most of it landed.' : 'Worth one more pass.'}
                </h3>
                <p className="muted" style={{ marginTop: '0.6rem' }}>
                  Every answer above is on a source line in this deck. The numbers matter more than the score.
                </p>
                <button type="button" className="btn btn--primary" style={{ marginTop: '1rem', minHeight: 44 }} onClick={reset}>
                  <RotateCcw size={15} aria-hidden="true" />
                  Run it again
                </button>
              </div>
            </div>
          ) : (
            <div className="glass card m-card">
              <div className="quiz__meta">
                <span>Question {state.index + 1} / {total}</span>
                <span>Score {state.score}</span>
              </div>
              <h3 className="quiz__q">{question.q}</h3>
              <div className="m-quiz-options" role="group" aria-label="Answer options">
                {question.options.map((opt, i) => {
                  const isPicked = answered?.choice === i
                  const isAnswer = i === question.answer
                  const cls = !answered ? '' : isAnswer ? 'is-correct' : isPicked ? 'is-wrong' : ''
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={`quiz-option ${cls}`}
                      onClick={() => answer(i)}
                      disabled={Boolean(answered)}
                    >
                      <span className="quiz-option__key mono">{i + 1}</span>
                      <span>{opt}</span>
                      {answered && isAnswer ? <Check size={16} style={{ marginLeft: 'auto', color: '#22c55e' }} aria-hidden="true" /> : null}
                      {answered && isPicked && !isAnswer ? <X size={16} style={{ marginLeft: 'auto', color: '#ef4444' }} aria-hidden="true" /> : null}
                    </button>
                  )
                })}
              </div>
              {answered ? (
                <div className="quiz__feedback">
                  <strong style={{ color: answered.correct ? '#4ade80' : '#fca5a5' }}>
                    {answered.correct ? 'Correct.' : 'Not quite.'}
                  </strong>
                  <p>{question.fact}</p>
                  <small>{question.source}</small>
                  <button type="button" className="btn btn--primary" style={{ marginTop: '0.9rem', minHeight: 44 }} onClick={advance}>
                    {state.index + 1 >= total ? 'See score' : 'Next question'}
                  </button>
                </div>
              ) : (
                <p className="m-note" style={{ marginTop: '1rem' }}>
                  TAP AN ANSWER · KEYS 1–4 ALSO WORK · ENTER TO CONTINUE
                </p>
              )}
            </div>
          )}
        </div>
      </SectionShell>
    )
  }

  return (
    <SectionShell
      id="quiz"
      index={index}
      theme="hope"
      kicker={quiz.kicker}
      title={quiz.title}
      message={quiz.message}
      source={quiz.sources}
      full
    >
      <div className="quiz">
        {state.done ? (
          <Reveal>
            <div className="glass card" style={{ position: 'relative', overflow: 'hidden' }}>
              <div className="score">
                <div className="score__ring" style={{ '--pct': (state.score / total) * 100 }}>
                  <span>
                    {state.score}/{total}
                  </span>
                </div>
                <div style={{ maxWidth: '34ch' }}>
                  <h3 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)' }}>
                    {state.score >= 7 ? 'That landed.' : state.score >= 5 ? 'Most of it landed.' : 'Worth one more pass.'}
                  </h3>
                  <p className="muted" style={{ marginTop: '0.6rem' }}>
                    Every answer above is on a source line in this deck. The numbers matter more than the score.
                  </p>
                  <button type="button" className="btn btn--primary" style={{ marginTop: '1rem' }} onClick={reset}>
                    <RotateCcw size={15} aria-hidden="true" />
                    Run it again
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        ) : (
          <Reveal>
            <div className="glass card" style={{ position: 'relative', overflow: 'hidden' }}>
              {answered?.correct ? <Confetti /> : null}

              <div className="quiz__meta">
                <span>
                  Question {state.index + 1} / {total}
                </span>
                <span>Score {state.score}</span>
              </div>

              <h3 className="quiz__q">{question.q}</h3>

              <div className="quiz__options" role="group" aria-label="Answer options">
                {question.options.map((opt, i) => {
                  const isPicked = answered?.choice === i
                  const isAnswer = i === question.answer
                  const cls = !answered
                    ? ''
                    : isAnswer
                      ? 'is-correct'
                      : isPicked
                        ? 'is-wrong'
                        : ''
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={`quiz-option ${cls}`}
                      onClick={() => answer(i)}
                      disabled={Boolean(answered)}
                    >
                      <span className="quiz-option__key mono">{i + 1}</span>
                      <span>{opt}</span>
                      {answered && isAnswer ? <Check size={16} style={{ marginLeft: 'auto', color: '#22c55e' }} aria-hidden="true" /> : null}
                      {answered && isPicked && !isAnswer ? <X size={16} style={{ marginLeft: 'auto', color: '#ef4444' }} aria-hidden="true" /> : null}
                    </button>
                  )
                })}
              </div>

              {answered ? (
                <div className="quiz__feedback">
                  <strong style={{ color: answered.correct ? '#4ade80' : '#fca5a5' }}>
                    {answered.correct ? 'Correct.' : 'Not quite.'}
                  </strong>
                  <p>{question.fact}</p>
                  <small>{question.source}</small>
                  <button type="button" className="btn btn--primary btn--sm" style={{ marginTop: '0.9rem' }} onClick={advance}>
                    {state.index + 1 >= total ? 'See score' : 'Next question'}
                  </button>
                </div>
              ) : (
                <p className="mono" style={{ fontSize: '0.64rem', color: 'var(--faint)', marginTop: '1rem' }}>
                  KEYS 1–4 ALSO WORK · ENTER TO CONTINUE
                </p>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </SectionShell>
  )
}
