import { useEffect, useRef } from 'react'
import { useGamePlayStore } from './game-play-store'

export function SequenceDisplay() {
  const gameState = useGamePlayStore((state) => state.gameState)
  const questions = useGamePlayStore((state) => state.questions)
  const currentQuestionIndex = useGamePlayStore(
    (state) => state.currentQuestionIndex,
  )
  const currentSequenceIndex = useGamePlayStore(
    (state) => state.currentSequenceIndex,
  )
  const config = useGamePlayStore((state) => state.config)
  const { setIsShowingSequence, setCurrentSequenceIndex, setGameState } = useGamePlayStore()

  const sequenceRef = useRef<NodeJS.Timeout | null>(null)

  const question = questions[currentQuestionIndex]

  useEffect(() => {
    if (questions.length > 0) {
      if (currentSequenceIndex < question.sequence.length - 1) {
        sequenceRef.current = setTimeout(() => {
          setCurrentSequenceIndex(currentSequenceIndex + 1)
        }, config?.sequenceSpeed)
      } else if (currentSequenceIndex === question.sequence.length - 1) {
        sequenceRef.current = setTimeout(() => {
          setIsShowingSequence(false)
          setGameState('answer')
        }, 500)
      }
    }

    return () => {
      if (sequenceRef.current) clearTimeout(sequenceRef.current)
    }
  }, [
    gameState,
    currentSequenceIndex,
    questions,
    currentQuestionIndex,
    config?.sequenceSpeed,
  ])

  return (
    <div className="bg-card border border-border rounded-2xl lg:rounded-3xl p-6 lg:p-12 text-center min-h-[280px] lg:min-h-[320px] flex items-center justify-center">
      <div className="space-y-4 lg:space-y-6">
        <div className="text-xs lg:text-sm font-medium text-muted-foreground">
          Remember the sequence
        </div>
        {currentSequenceIndex >= 0 &&
        currentSequenceIndex < question.sequence.length ? (
          <div className="animate-in zoom-in duration-300">
            <div className="text-6xl lg:text-7xl font-bold text-foreground mb-3 lg:mb-4">
              {question.sequence[currentSequenceIndex].operation === 'start'
                ? question.sequence[currentSequenceIndex].value
                : question.sequence[currentSequenceIndex].operation === ''
                  ? `+${question.sequence[currentSequenceIndex].value}`
                  : `${question.sequence[currentSequenceIndex].operation}${question.sequence[currentSequenceIndex].value}`}
            </div>
            <div className="text-xs lg:text-sm text-muted-foreground">
              {currentSequenceIndex + 1} of {question.sequence.length}
            </div>
          </div>
        ) : (
          <div className="text-2xl lg:text-3xl text-muted-foreground">
            Get ready...
          </div>
        )}
      </div>
    </div>
  )
}
