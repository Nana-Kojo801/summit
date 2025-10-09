import { Delete } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useGamePlayStore } from './game-play-store'

const UserAnswerDisplay = () => {
  const questions = useGamePlayStore((state) => state.questions)
  const currentQuestionIndex = useGamePlayStore(
    (state) => state.currentQuestionIndex,
  )
  const score = useGamePlayStore((state) => state.score)
  const answers = useGamePlayStore((state) => state.answers)
  const questionStartTime = useGamePlayStore((state) => state.questionStartTime)
  const timeRemaining = useGamePlayStore((state) => state.timeRemaining)
  const { setIsCorrect, setGameState, setScore, setAnswers } =
    useGamePlayStore()

  const [userAnswer, setUserAnswer] = useState('')

  const onInput = (input: string) => {
    if (input === 'backspace') {
      setUserAnswer((prev) => prev.slice(0, -1))
    } else if (input === '-') {
      setUserAnswer((prev) =>
        prev.startsWith('-') ? prev.slice(1) : '-' + prev,
      )
    } else {
      setUserAnswer((prev) => prev + input)
    }
  }

  const onSubmit = () => {
    if (userAnswer.trim() === '' || timeRemaining < 0) return

    const currentQuestion = questions[currentQuestionIndex]
    const userAnswerNum = parseInt(userAnswer)
    const correct = userAnswerNum === currentQuestion.answer
    const timeSpent = Date.now() - questionStartTime

    setIsCorrect(correct)
    setGameState('result')

    if (correct) {
      setScore(score + 1)
    }

    setAnswers([
      ...answers,
      {
        question: currentQuestion,
        userAnswer: userAnswerNum,
        correct,
        timeSpent,
      },
    ])
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') {
        onInput(e.key)
      } else if (e.key === 'Backspace') {
        onInput('backspace')
      } else if (e.key === 'Enter') {
        onSubmit()
      } else if (e.key === '-' || e.key === '_') {
        onInput('-')
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onInput, onSubmit])

  return (
    <div className="bg-card border border-border rounded-2xl lg:rounded-3xl p-3 lg:p-6 text-center">
      <div className="text-xs lg:text-sm font-medium text-muted-foreground mb-2 lg:mb-3">
        What's the result?
      </div>

      <div className="max-w-[260px] lg:max-w-[260px] mx-auto space-y-2 lg:space-y-2">
        {/* Answer Display */}
        <div className="rounded-lg border border-border bg-background px-3 py-3 lg:py-3 min-h-[56px] lg:min-h-[56px] flex items-center justify-center">
          <div className="text-2xl lg:text-3xl font-bold text-foreground font-mono">
            {userAnswer}
          </div>
        </div>

        {/* Custom Keypad */}
        <div className="grid grid-cols-3 gap-1.5">
          {['7', '8', '9', '4', '5', '6', '1', '2', '3'].map((num) => (
            <button
              key={num}
              onClick={() => onInput(num)}
              className="h-14 lg:h-14 rounded-lg bg-muted hover:bg-muted/70 active:scale-95 transition-all text-lg lg:text-lg font-bold text-foreground"
            >
              {num}
            </button>
          ))}
          <button
            onClick={() => onInput('-')}
            className="h-14 lg:h-14 rounded-lg bg-muted hover:bg-muted/70 active:scale-95 transition-all text-base lg:text-base font-bold text-foreground"
          >
            +/−
          </button>
          <button
            onClick={() => onInput('0')}
            className="h-14 lg:h-14 rounded-lg bg-muted hover:bg-muted/70 active:scale-95 transition-all text-lg lg:text-lg font-bold text-foreground"
          >
            0
          </button>
          <button
            onClick={() => onInput('backspace')}
            className="h-14 lg:h-14 rounded-lg bg-muted hover:bg-muted/70 active:scale-95 transition-all flex items-center justify-center"
          >
            <Delete className="h-4 w-4 lg:h-4 lg:w-4 text-foreground" />
          </button>
        </div>

        {/* Submit Button */}
        <button
          onClick={onSubmit}
          disabled={!userAnswer}
          className="w-full rounded-lg bg-primary px-3 py-2.5 lg:py-2.5 text-base lg:text-base font-bold text-white transition-colors hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Submit
        </button>
      </div>
    </div>
  )
}

export default UserAnswerDisplay
