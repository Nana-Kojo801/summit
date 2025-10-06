import { create } from 'zustand'

export type Operation = 'addition' | 'subtraction' | 'multiplication' | 'division' | 'mixed'
export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert'

interface Question {
  sequence: { value: number; operation: string }[]
  answer: number
  display: string
}

interface PracticeState {
  // Settings state
  selectedOperation: Operation
  selectedDifficulty: Difficulty
  timeLimit: number
  questionCount: number
  minNumber: number
  maxNumber: number
  
  // Game state
  isPlaying: boolean
  currentQuestion: number
  questions: Question[]
  userAnswer: string
  score: number
  timeRemaining: number
  showResult: boolean
  isCorrect: boolean
  
  // Sequence display state
  isShowingSequence: boolean
  currentSequenceIndex: number
  sequenceSpeed: number

  // Stats
  sessionsToday: number
  totalQuestions: number
  accuracy: number
  bestStreak: number

  // Settings actions
  setSelectedOperation: (operation: Operation) => void
  setSelectedDifficulty: (difficulty: Difficulty) => void
  setTimeLimit: (timeLimit: number) => void
  setQuestionCount: (count: number) => void
  setMinNumber: (min: number) => void
  setMaxNumber: (max: number) => void

  // Game actions
  startSession: () => void
  endSession: () => void
  submitAnswer: () => void
  handleKeypadInput: (value: string) => void
  exitSession: () => void
  
  // Utility actions
  reset: () => void
  generateQuestions: () => void
  processSequenceTimer: () => void
  resetGame: () => void
}

export const usePractice = create<PracticeState>((set, get) => ({
  // Settings state
  selectedOperation: 'addition',
  selectedDifficulty: 'medium',
  timeLimit: 60,
  questionCount: 10,
  minNumber: 1,
  maxNumber: 100,
  
  // Game state
  isPlaying: false,
  currentQuestion: 0,
  questions: [],
  userAnswer: '',
  score: 0,
  timeRemaining: 0,
  showResult: false,
  isCorrect: false,
  
  // Sequence display state
  isShowingSequence: false,
  currentSequenceIndex: 0,
  sequenceSpeed: 1500,

  // Stats
  sessionsToday: 3,
  totalQuestions: 124,
  accuracy: 92,
  bestStreak: 15,

  // Settings actions
  setSelectedOperation: (selectedOperation) => set({ selectedOperation }),
  setSelectedDifficulty: (selectedDifficulty) => {
    // Update number ranges based on difficulty
    const ranges = {
      easy: { min: 1, max: 20 },
      medium: { min: 1, max: 100 },
      hard: { min: 1, max: 500 },
      expert: { min: 1, max: 1000 }
    }
    set({ selectedDifficulty, minNumber: ranges[selectedDifficulty].min, maxNumber: ranges[selectedDifficulty].max })
  },
  setTimeLimit: (timeLimit) => set({ timeLimit }),
  setQuestionCount: (questionCount) => set({ questionCount }),
  setMinNumber: (minNumber) => set({ minNumber }),
  setMaxNumber: (maxNumber) => set({ maxNumber }),

  // Game actions
  startSession: () => {
    const state = get()
    state.generateQuestions()
    set({
      isPlaying: true,
      currentQuestion: 0,
      score: 0,
      userAnswer: '',
      timeRemaining: state.timeLimit,
      showResult: false,
      isShowingSequence: true,
      currentSequenceIndex: 0
    })
  },

  endSession: () => {
    set({ isPlaying: false })
  },

  submitAnswer: () => {
    const state = get()
    const question = state.questions[state.currentQuestion]
    const correct = parseInt(state.userAnswer) === question.answer
    
    set({ 
      isCorrect: correct,
      showResult: true,
      score: correct ? state.score + 1 : state.score
    })

    setTimeout(() => {
      if (state.currentQuestion < state.questions.length - 1) {
        set({
          currentQuestion: state.currentQuestion + 1,
          userAnswer: '',
          showResult: false,
          isShowingSequence: true,
          currentSequenceIndex: 0
        })
      } else {
        state.endSession()
      }
    }, 1500)
  },

  handleKeypadInput: (value: string) => {
    const state = get()
    if (value === 'clear') {
      set({ userAnswer: '' })
    } else if (value === 'backspace') {
      set({ userAnswer: state.userAnswer.slice(0, -1) })
    } else if (value === '-') {
      if (state.userAnswer === '') {
        set({ userAnswer: '-' })
      } else if (state.userAnswer === '-') {
        set({ userAnswer: '' })
      }
    } else {
      // Prevent multiple leading zeros
      if (state.userAnswer === '0' && value === '0') return
      if (state.userAnswer === '0' && value !== '0') {
        set({ userAnswer: value })
      } else {
        set({ userAnswer: state.userAnswer + value })
      }
    }
  },

  exitSession: () => {
    set({ isPlaying: false })
  },

  // Utility actions
  generateQuestions: () => {
    const state = get()
    const operations = state.selectedOperation === 'mixed' 
      ? ['addition', 'subtraction', 'multiplication', 'division']
      : [state.selectedOperation]

    const newQuestions: Question[] = []
    const generateNumber = () => Math.floor(Math.random() * (state.maxNumber - state.minNumber + 1)) + state.minNumber

    for (let i = 0; i < state.questionCount; i++) {
      const sequence: { value: number; operation: string }[] = []
      const sequenceLength = Math.floor(Math.random() * 3) + 4 // 4-6 numbers

      let runningTotal = generateNumber()
      sequence.push({ value: runningTotal, operation: 'start' })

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

  processSequenceTimer: () => {
    const state = get()
    if (state.isShowingSequence && state.questions.length > 0) {
      const sequence = state.questions[state.currentQuestion].sequence
      if (state.currentSequenceIndex < sequence.length - 1) {
        setTimeout(() => {
          set({ currentSequenceIndex: state.currentSequenceIndex + 1 })
        }, state.sequenceSpeed)
      } else {
        setTimeout(() => {
          set({ isShowingSequence: false })
        }, state.sequenceSpeed)
      }
    }
  },

  reset: () => {
    set({
      isPlaying: false,
      currentQuestion: 0,
      questions: [],
      userAnswer: '',
      score: 0,
      timeRemaining: 0,
      showResult: false,
      isCorrect: false,
      isShowingSequence: false,
      currentSequenceIndex: 0
    })
  },

  resetGame: () => {
    set({
      questions: [],
      isPlaying: false
    })
  }
}))