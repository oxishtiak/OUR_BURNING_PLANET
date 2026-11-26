import { create } from 'zustand'

const PLEDGE_KEY = 'obp-pledges-v1'

function loadPledges() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(PLEDGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function savePledges(list) {
  try {
    window.localStorage.setItem(PLEDGE_KEY, JSON.stringify(list))
  } catch {
    /* storage unavailable — pledges stay in memory */
  }
}

export const useStore = create((set, get) => ({
  booted: false,
  progress: 0,
  active: 0,

  presenter: false,
  notesOpen: false,
  overviewOpen: false,

  greenhouse: 424,
  year: 2024,
  scenario: 'mid',
  seaLevel: 0.5,
  forestCut: 0,
  cleaned: false,
  aqi: 120,
  pledges: loadPledges(),
  quiz: { index: 0, score: 0, answered: null, done: false },
  calcInput: {
    carKm: 60,
    motorbikeKm: 0,
    busKm: 20,
    electricityKwh: 250,
    diet: 'mixed',
    shopping: 'medium',
    flights: 1,
  },
  calcStep: 0,

  setBooted: (v) => set({ booted: v }),
  setProgress: (v) => set({ progress: v }),
  setActive: (v) => set({ active: v }),

  togglePresenter: () => set((s) => ({ presenter: !s.presenter, overviewOpen: false })),
  toggleNotes: () => set((s) => ({ notesOpen: !s.notesOpen })),
  toggleOverview: () => set((s) => ({ overviewOpen: !s.overviewOpen })),
  closeOverlays: () => set({ overviewOpen: false, notesOpen: false }),

  setGreenhouse: (v) => set({ greenhouse: v }),
  setYear: (v) => set({ year: v }),
  setScenario: (v) => set({ scenario: v }),
  setSeaLevel: (v) => set({ seaLevel: v }),
  setForestCut: (v) => set({ forestCut: v }),
  setCleaned: (v) => set({ cleaned: v }),
  setAqi: (v) => set({ aqi: v }),

  togglePledge: (id) =>
    set((s) => {
      const next = s.pledges.includes(id) ? s.pledges.filter((p) => p !== id) : [...s.pledges, id]
      savePledges(next)
      return { pledges: next }
    }),

  answerQuiz: (choice) => {
    const { quiz } = get()
    if (quiz.done || quiz.answered !== null) return
    const correct = choice === QUIZ_ANSWERS[quiz.index]
    set({
      quiz: {
        ...quiz,
        score: quiz.score + (correct ? 1 : 0),
        answered: { choice, correct },
      },
    })
  },
  advanceQuiz: () =>
    set((s) => {
      if (s.quiz.answered === null) return {}
      const last = s.quiz.index + 1 >= QUIZ_ANSWERS.length
      return {
        quiz: {
          ...s.quiz,
          index: last ? s.quiz.index : s.quiz.index + 1,
          answered: null,
          done: last,
        },
      }
    }),
  resetQuiz: () => set({ quiz: { index: 0, score: 0, answered: null, done: false } }),

  setCalcInput: (patch) => set((s) => ({ calcInput: { ...s.calcInput, ...patch } })),
  setCalcStep: (v) => set({ calcStep: v }),
}))

/* injected at module load from content to avoid a circular import */
let QUIZ_ANSWERS = []
export function registerQuizAnswers(answers) {
  QUIZ_ANSWERS = answers
}
