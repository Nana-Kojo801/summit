import { Check, X } from 'lucide-react'
import { useGamePlayStore } from './game-play-store'
import { useEffect } from 'react'

export function ResultDisplay() {
  const isCorrect = useGamePlayStore((state) => state.isCorrect)
  const questions = useGamePlayStore((state) => state.questions)
  const config = useGamePlayStore((state) => state.config)
  const currentQuestionIndex = useGamePlayStore(
    (state) => state.currentQuestionIndex,
  )
  const {
    setCurrentQuestionIndex,
    setCurrentSequenceIndex,
    setGameState,
    setIsCorrect,
    setQuestionStartTime,
    setTimeRemaining,
  } = useGamePlayStore()

  const correctAnswer = questions[currentQuestionIndex].answer

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
        setIsCorrect(false)
        setCurrentSequenceIndex(0)
        setTimeRemaining(config!.timeLimit)
        setGameState('sequence')
        setQuestionStartTime(Date.now())
      } else {
        console.log('finished')
        setGameState('finished')
        clearTimeout(timeoutId)
      }
    }, 1500)

    return () => clearTimeout(timeoutId)
  }, [currentQuestionIndex, questions.length])

  return (
    <div className="animate-in zoom-in duration-300">
      <div
        className={`flex flex-col items-center gap-4 ${isCorrect ? 'text-chart-3' : 'text-destructive'}`}
      >
        <div
          className={`w-16 h-16 lg:w-20 lg:h-20 rounded-full flex items-center justify-center ${
            isCorrect ? 'bg-chart-3/10' : 'bg-destructive/10'
          }`}
        >
          {isCorrect ? (
            <Check className="h-8 w-8 lg:h-10 lg:w-10" strokeWidth={3} />
          ) : (
            <X className="h-8 w-8 lg:h-10 lg:w-10" strokeWidth={3} />
          )}
        </div>
        <div className="text-xl lg:text-2xl font-bold">
          {isCorrect ? 'Correct!' : 'Incorrect'}
        </div>
        {!isCorrect && (
          <div className="text-sm lg:text-base text-muted-foreground">
            Correct answer:{' '}
            <span className="font-bold text-foreground">{correctAnswer}</span>
          </div>
        )}
      </div>
    </div>
  )
}
