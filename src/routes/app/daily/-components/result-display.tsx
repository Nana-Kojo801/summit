import { Check, X } from 'lucide-react'

interface ResultDisplayProps {
  isCorrect: boolean
  answer?: number
  sequence: string
}

export function ResultDisplay({ isCorrect, answer, sequence }: ResultDisplayProps) {
  return (
    <div className="text-center py-8 sm:py-12 animate-in zoom-in duration-300">
      {isCorrect ? (
        <div className="space-y-3 sm:space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-chart-3/10 mx-auto mb-2">
            <Check className="h-8 w-8 sm:h-10 sm:w-10 text-chart-3" />
          </div>
          <div className="text-xl sm:text-2xl font-bold text-chart-3">Correct!</div>
          <div className="text-xs sm:text-sm text-muted-foreground">{sequence}</div>
        </div>
      ) : (
        <div className="space-y-3 sm:space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-destructive/10 mx-auto mb-2">
            <X className="h-8 w-8 sm:h-10 sm:w-10 text-destructive" />
          </div>
          <div className="text-xl sm:text-2xl font-bold text-destructive">Wrong</div>
          <div className="text-base sm:text-lg text-muted-foreground">Answer: {answer}</div>
          <div className="text-xs sm:text-sm text-muted-foreground">{sequence}</div>
        </div>
      )}
    </div>
  )
}