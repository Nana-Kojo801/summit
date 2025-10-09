import type { Doc } from "@convex/_generated/dataModel"

export type User = Doc<"users">
export type PracticePreset = Doc<"practicePresets">

export interface Question {
  sequence: { value: number; operation: string }[]
  answer: number
  display: string
}

export interface QuestionConfig {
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