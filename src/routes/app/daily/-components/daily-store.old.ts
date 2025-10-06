import { create } from 'zustand'

interface Question {
  sequence: { value: number; operation: string }[]
  answer: number
  display: string
}

interface DailyState {
  currentQuestion: number
  questions: Question[]
  time: number
  score: number
  streak: number
  userAnswer: string
  showResult: boolean
  isCorrect: boolean
  isShowingSequence: boolean
  currentSequenceIndex: number
  state: 'ready' | 'playing' | 'completed'
  sequenceSpeed: number
  totalQuestions: number
  setCurrentQuestion: (currentQuestion: number) => void
  setQuestions: (questions: Question[]) => void
  setTime: (time: number) => void
  setScore: (score: number) => void
  setStreak: (streak: number) => void
  setUserAnswer: (userAnswer: string) => void
  setShowResult: (showResult: boolean) => void
  setIsCorrect: (isCorrect: boolean) => void
  setIsShowingSequence: (isShowingSequence: boolean) => void
  setCurrentSequenceIndex: (currentSequenceIndex: number) => void
  setState: (state: 'ready' | 'playing' | 'completed') => void
  reset: () => void
  generateQuestions: () => void
  startNewGame: () => void
  submitAnswer: () => void
  processSequenceTimer: () => void
  stopTimer: () => void
}

export const useDaily = create<DailyState>((set, get) => ({
  currentQuestion: 0,
  questions: [],
  time: 120,
  score: 0,
  streak: 0,
  userAnswer: '',
  showResult: false,
  isCorrect: false,
  isShowingSequence: false,
  currentSequenceIndex: 0,
  state: 'ready',
  sequenceSpeed: 1200,
  totalQuestions: 10,

  setCurrentQuestion: (currentQuestion) => set({ currentQuestion }),
  setQuestions: (questions) => set({ questions }),
  setTime: (time) => set({ time }),
  setScore: (score) => set({ score }),
  setStreak: (streak) => set({ streak }),
  setUserAnswer: (userAnswer) => set({ userAnswer }),
  setShowResult: (showResult) => set({ showResult }),
  setIsCorrect: (isCorrect) => set({ isCorrect }),
  setIsShowingSequence: (isShowingSequence) => set({ isShowingSequence }),
  setCurrentSequenceIndex: (currentSequenceIndex) => set({ currentSequenceIndex }),
  setState: (state) => set({ state }),

  reset: () => set({
    currentQuestion: 0,
    questions: [],
    time: 120,
    score: 0,
    streak: 0,
    userAnswer: '',
    showResult: false,
    isCorrect: false,
    isShowingSequence: false,
    currentSequenceIndex: 0,
    state: 'ready'
  }),

  generateQuestions: () => {
    const state = get()
    const operations = ['addition', 'subtraction', 'multiplication', 'division']
    const newQuestions: Question[] = []
    const minNumber = 1
    const maxNumber = 20
    
    const generateNumber = () => Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber

    for (let i = 0; i < state.totalQuestions; i++) {
      const sequence: Array<{ value: number; operation: string }> = []
      const sequenceLength = Math.floor(Math.random() * 3) + 4 // 4-6 numbers
      
      const initial = generateNumber()
      let runningTotal = initial
      sequence.push({ value: initial, operation: 'start' })

      for (let j = 0; j < sequenceLength; j++) {
        const operation = operations[Math.floor(Math.random() * operations.length)]
        const value = generateNumber()

        switch (operation) {
          case 'addition': 
            runningTotal += value
            sequence.push({ value, operation: '' })
            break
          case 'subtraction':
            runningTotal -= value
            sequence.push({ value, operation: '-' })
            break
          case 'multiplication':
            runningTotal *= value
            sequence.push({ value, operation: '×' })
            break
          case 'division':
            const divisor = value === 0 ? 1 : value
            runningTotal = Math.floor(runningTotal / divisor)
            sequence.push({ value: divisor, operation: '÷' })
            break
        }
      }

      const display = sequence.map(s => {
        if (s.operation === 'start') return String(s.value)
        if (s.operation === '') return `+${s.value}`
        return `${s.operation}${s.value}`
      }).join(' ')

      newQuestions.push({ sequence, answer: runningTotal, display })
    }

    set({ questions: newQuestions })
  },

  startNewGame: () => {
    const self = get()
    self.generateQuestions()
    set({
      state: 'playing',
      time: 120,
      currentQuestion: 0,
      score: 0,
      streak: 0,
      userAnswer: '',
      showResult: false,
      isShowingSequence: true,
      currentSequenceIndex: 0
    })
  },

  submitAnswer: () => {
    const {
      questions,
      currentQuestion,
      userAnswer,
      score
    } = get()

    const question = questions[currentQuestion]
    const correct = parseInt(userAnswer) === question.answer
    set({ 
      isCorrect: correct,
      showResult: true,
      score: correct ? score + (50 + currentQuestion * 10) : score,
      streak: correct ? get().streak + 1 : 0
    })

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        set({
          currentQuestion: currentQuestion + 1,
          userAnswer: '',
          showResult: false,
          isShowingSequence: true,
          currentSequenceIndex: 0
        })
      } else {
        set({ state: 'completed' })
      }
    }, 2000)
  },

  processSequenceTimer: () => {
    const {
      isShowingSequence,
      questions,
      currentQuestion,
      currentSequenceIndex,
      sequenceSpeed
    } = get()

    if (isShowingSequence && questions.length > 0) {
      const sequence = questions[currentQuestion].sequence
      
      if (currentSequenceIndex < sequence.length) {
        const timer = setTimeout(() => {
          set({ currentSequenceIndex: currentSequenceIndex + 1 })
        }, sequenceSpeed)
        return () => clearTimeout(timer)
      } else {
        // Sequence complete, allow answer input
        setTimeout(() => {
          set({ isShowingSequence: false })
        }, 500)
      }
    }
  },

  stopTimer: () => {
    const { state, time, showResult } = get()
    
    if (state === 'playing' && time > 0 && !showResult) {
      const timer = setTimeout(() => set({ time: time - 1 }), 1000)
      return () => clearTimeout(timer)
    } else if (time === 0) {
      set({ state: 'completed' })
    }
  }

      let runningTotal = Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber
      sequence.push({ value: runningTotal, operation: 'start' })

      for (let j = 0; j < sequenceLength; j++) {
        const operation = operations[Math.floor(Math.random() * operations.length)]
        const value = Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber

        switch (operation) {
          case 'addition':
            runningTotal += value
            sequence.push({ value, operation: '' })
            break
          case 'subtraction':
            runningTotal -= value
            sequence.push({ value, operation: '-' })
            break
          case 'multiplication':
            runningTotal *= value
            sequence.push({ value, operation: '×' })
            break
          case 'division':
            const divisor = value === 0 ? 1 : value
            runningTotal = Math.floor(runningTotal / divisor)
            sequence.push({ value: divisor, operation: '÷' })
            break
        }
      }

      const display = sequence.map(s => {
        if (s.operation === 'start') return String(s.value)
        if (s.operation === '') return `+${s.value}`
        return `${s.operation}${s.value}`
      }).join(' ')

      newQuestions.push({ sequence, answer: runningTotal, display })
    }

    set({ questions: newQuestions })
  }
}))