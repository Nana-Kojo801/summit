import { generateQuestions } from '@/lib/helpers'
import type { QuestionConfig } from '@/types'
import { create } from 'zustand'
import type { GamePlayStore } from './types'

export const useGamePlayStore = create<GamePlayStore>((set, get) => ({
  config: null,
  questions: [],
  answers: [],
  gameState: 'idle',
  score: 0,
  currentQuestionIndex: 0,
  timeRemaining: 0,
  isShowingSequence: false,
  currentSequenceIndex: 0,
  questionStartTime: 0,
  isCorrect: false,

  setGameState: (gameState) => set({ gameState }),
  setScore: (score) => set({ score }),
  setAnswers: (answers) => set({ answers }),
  setCurrentQuestionIndex: (currentQuestionIndex) =>
    set({ currentQuestionIndex }),
  setTimeRemaining: (timeRemaining) => set({ timeRemaining }),
  setIsShowingSequence: (isShowingSequence) => set({ isShowingSequence }),
  setCurrentSequenceIndex: (currentSequenceIndex) =>
    set({ currentSequenceIndex }),
  setQuestionStartTime: (startTime) => set({ questionStartTime: startTime }),
  setIsCorrect: (isCorrect) => set({ isCorrect }),

  getResults: () => {
    const { score, questions, config, answers } = get()
    return {
      score,
      totalQuestions: questions.length,
      accuracy:
        questions.length > 0 ? Math.round((score / questions.length) * 100) : 0,
      timeLimit: config!.timeLimit,
      answers,
    }
  },

  init: (config: QuestionConfig) => {
    const questions = generateQuestions(config)
    console.log(questions)
    set({
      config,
      questions,
      gameState: 'countdown',
      timeRemaining: config.timeLimit,
      score: 0,
      answers: [],
    })
  },
  playAgain: () => {
    const { config } = get()
    set({
      answers: [],
      questions: generateQuestions(config!),
      currentQuestionIndex: 0,
      currentSequenceIndex: 0,
      gameState: 'countdown',
      questionStartTime: 0,
      isCorrect: false,
      score: 0,
      timeRemaining: config!.timeLimit,
    })
  },
  reset: () => {
    const { config } = get()
    set({
      config: null,
      questionStartTime: 0,
      currentQuestionIndex: 0,
      currentSequenceIndex: 0,
      questions: [],
      gameState: 'idle',
      score: 0,
      answers: [],
      isCorrect: false,
      timeRemaining: config!.timeLimit,
    })
  },
}))
