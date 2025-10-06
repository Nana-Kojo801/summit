import { Award } from 'lucide-react'
import { usePractice } from './practice-store'

export function ResultsScreen() {
  const { questions, score, timeLimit, resetGame, startSession } = usePractice()

  const accuracy = Math.round((score / questions.length) * 100)

  return (
    <div className="min-h-screen flex items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-6 sm:mb-8 animate-in zoom-in duration-500">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-primary/10 border border-primary/20 mb-4 sm:mb-6">
            <Award className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-1.5 sm:mb-2">
            Session Complete!
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Great work! Here's how you did
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div className="bg-card border border-border rounded-xl p-4 sm:p-6 text-center">
            <div className="text-3xl sm:text-4xl font-bold text-primary mb-1.5 sm:mb-2">
              {score}/{questions.length}
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground">
              Correct
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-4 sm:p-6 text-center">
            <div className="text-3xl sm:text-4xl font-bold text-chart-3 mb-1.5 sm:mb-2">
              {accuracy}%
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground">
              Accuracy
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-4 sm:p-6 text-center">
            <div className="text-3xl sm:text-4xl font-bold text-chart-4 mb-1.5 sm:mb-2">
              {timeLimit > 0 ? `${timeLimit}s` : '∞'}
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground">Time</div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <button
            onClick={resetGame}
            className="flex-1 rounded-lg sm:rounded-xl border border-border bg-background px-4 py-3 sm:py-4 text-sm sm:text-base font-semibold text-foreground hover:bg-muted transition-colors"
          >
            Back to Setup
          </button>
          <button
            onClick={startSession}
            className="flex-1 rounded-lg sm:rounded-xl bg-primary px-4 py-3 sm:py-4 text-sm sm:text-base font-semibold text-white hover:bg-primary/90 transition-colors"
          >
            Practice Again
          </button>
        </div>
      </div>
    </div>
  )
}
