import { Award, TrendingUp, Clock, Target, RotateCcw, Home } from 'lucide-react'
import { useGamePlayStore } from './game-play-store'

interface FinishedPageProps {
  onExit: () => void
  customHeader?: React.ReactNode
  customStats?: React.ReactNode
  customActions?: React.ReactNode
  showConfetti?: boolean
}

export function FinishedPage({ 
  customHeader,
  customStats,
  customActions,
  onExit,
  showConfetti: _showConfetti = false
}: FinishedPageProps) {
  const { getResults, playAgain } = useGamePlayStore()
  const { score, totalQuestions, accuracy, answers } = getResults()
  
  // Calculate additional stats
  const avgTimePerQuestion = answers.length > 0 
    ? Math.round(answers.reduce((acc, a) => acc + a.timeSpent, 0) / answers.length / 1000) 
    : 0
  const perfectScore = score === totalQuestions

  return (
    <div className="min-h-screen flex items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-xl">
        {/* Header */}
        {customHeader || (
          <div className="text-center mb-4 sm:mb-6 animate-in zoom-in duration-500">
            <div className={`inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-xl mb-3 sm:mb-4 ${
              perfectScore 
                ? 'bg-gradient-to-br from-primary to-accent' 
                : 'bg-primary/10 border border-primary/20'
            }`}>
              <Award className={`h-7 w-7 sm:h-8 sm:w-8 ${perfectScore ? 'text-white' : 'text-primary'}`} />
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-1">
              {perfectScore ? 'Perfect Score!' : 'Session Complete!'}
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {perfectScore 
                ? '🎉 Incredible work! Keep it up!' 
                : 'Great work! Here\'s how you did'}
            </p>
          </div>
        )}

        {/* Stats Grid */}
        {customStats || (
          <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4 sm:mb-6">
            {/* Score */}
            <div className="bg-card border border-border rounded-lg p-3 sm:p-4 text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Target className="h-3.5 w-3.5 text-primary" />
                <div className="text-xs text-muted-foreground">Score</div>
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-primary">
                {score}/{totalQuestions}
              </div>
            </div>

            {/* Accuracy */}
            <div className="bg-card border border-border rounded-lg p-3 sm:p-4 text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <TrendingUp className="h-3.5 w-3.5 text-chart-3" />
                <div className="text-xs text-muted-foreground">Accuracy</div>
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-chart-3">
                {accuracy}%
              </div>
            </div>

            {/* Time */}
            <div className="bg-card border border-border rounded-lg p-3 sm:p-4 text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Clock className="h-3.5 w-3.5 text-chart-4" />
                <div className="text-xs text-muted-foreground">Avg Time</div>
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-chart-4">
                {avgTimePerQuestion}s
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        {customActions || (
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <button
              onClick={onExit}
              className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 sm:py-3 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
            >
              <Home className="h-4 w-4" />
              Quit
            </button>
            <button
              onClick={playAgain}
              className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 sm:py-3 text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              Play Again
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

