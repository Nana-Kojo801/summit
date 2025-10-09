import type { QuestionConfig } from "@/types"

export type GameState =
  | 'idle'
  | 'countdown'
  | 'sequence'
  | 'answer'
  | 'result'
  | 'finished'

export interface GamePlayStore {
  config: QuestionConfig | null
  questions: Question[]
  answers: AnswerRecord[]
  gameState: GameState
  score: number
  currentQuestionIndex: number
  timeRemaining: number
  isShowingSequence: boolean
  currentSequenceIndex: number
  questionStartTime: number
  isCorrect: boolean

  setGameState: (gameState: GameState) => void
  setScore: (score: number) => void
  setAnswers: (answers: AnswerRecord[]) => void
  setCurrentQuestionIndex: (currentQuestionIndex: number) => void
  setTimeRemaining: (timeRemaining: number) => void
  setIsShowingSequence: (isShowingSequence: boolean) => void
  setCurrentSequenceIndex: (currentSequenceIndex: number) => void
  setQuestionStartTime: (startTime: number) => void
  setIsCorrect: (isCorrect: boolean) => void

  getResults: () => GameResult

  init: (config: QuestionConfig) => void
  playAgain: () => void
  reset: () => void
}

export interface GameSettings {
  selectedOperations: (
    | '+'
    | '-'
    | 'x'
    | '/'
  )[]
  questionCount: number
  timeLimit: number
  minNumber: number
  maxNumber: number
  sequenceType: 'fixed' | 'range'
  sequenceLength: number
  minSequenceLength: number
  maxSequenceLength: number
  sequenceSpeed: number
}

export interface Question {
  sequence: { value: number; operation: string }[]
  answer: number
  display: string
}

export interface GameResult {
  score: number
  totalQuestions: number
  accuracy: number
  timeLimit: number
  answers: AnswerRecord[]
}

export interface AnswerRecord {
  question: Question
  userAnswer: number | null
  correct: boolean
  timeSpent: number
}
