import { Check, X } from 'lucide-react'
import { usePractice } from '../practice-store'

export function ResultDisplay() {
  const { isCorrect, currentQuestion, questions } = usePractice()
  const question = questions[currentQuestion]

  return (
    <div className="animate-in zoom-in duration-300">
      {isCorrect ? (
        <div className="space-y-2 lg:space-y-3">
          <div className="inline-flex items-center justify-center w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-chart-3/10 mx-auto mb-2">
            <Check className="h-6 w-6 lg:h-8 lg:w-8 text-chart-3" />
          </div>
          <div className="text-lg lg:text-xl font-bold text-chart-3">Correct!</div>
          <div className="text-xs lg:text-sm text-muted-foreground">{question.display}</div>
        </div>
      ) : (
        <div className="space-y-2 lg:space-y-3">
          <div className="inline-flex items-center justify-center w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-destructive/10 mx-auto mb-2">
            <X className="h-6 w-6 lg:h-8 lg:w-8 text-destructive" />
          </div>
          <div className="text-lg lg:text-xl font-bold text-destructive">Wrong</div>
          <div className="text-sm lg:text-base text-muted-foreground">Answer: {question.answer}</div>
          <div className="text-xs text-muted-foreground">{question.display}</div>
        </div>
      )}
    </div>
  )
}