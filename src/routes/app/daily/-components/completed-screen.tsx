import { Medal, Trophy, Star, Check } from 'lucide-react'

interface CompletedScreenProps {
  score: number
  accuracy: number
  correct: number
  onTryAgain: () => void
}

export function CompletedScreen({
  score,
  accuracy,
  correct,
  onTryAgain
}: CompletedScreenProps) {
  const rank = score > 700 ? 'S' : score > 500 ? 'A' : score > 300 ? 'B' : 'C'
  const rankColor = score > 700 ? 'chart-4' : score > 500 ? 'accent' : score > 300 ? 'primary' : 'muted-foreground'
  
  const getRankIcon = () => {
    if (rank === 'S') return <Medal className="h-12 w-12 sm:h-14 sm:w-14 text-white" />
    if (rank === 'A') return <Trophy className="h-12 w-12 sm:h-14 sm:w-14 text-white" />
    if (rank === 'B') return <Star className="h-12 w-12 sm:h-14 sm:w-14 text-white" />
    return <Check className="h-12 w-12 sm:h-14 sm:w-14 text-white" />
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-6 lg:p-8">
      <div className="w-full max-w-3xl">
        {/* Rank Badge */}
        <div className="text-center mb-10">
          <div className="inline-block animate-in zoom-in duration-500">
            <div className={`w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl sm:rounded-3xl bg-${rankColor} flex items-center justify-center border border-${rankColor}/20 mb-4 mx-auto`}>
              {getRankIcon()}
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-1.5 sm:mb-2">
              Challenge Complete!
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">Here's how you performed</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div className="rounded-xl sm:rounded-2xl bg-card border border-border p-4 sm:p-5 lg:p-6 text-center space-y-1.5 sm:space-y-2">
            <div className="text-3xl sm:text-4xl font-bold text-primary">{score}</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Total Score</div>
          </div>
          <div className="rounded-xl sm:rounded-2xl bg-card border border-border p-4 sm:p-5 lg:p-6 text-center space-y-1.5 sm:space-y-2">
            <div className="text-3xl sm:text-4xl font-bold text-chart-3">{accuracy}%</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Accuracy</div>
          </div>
          <div className="rounded-xl sm:rounded-2xl bg-card border border-border p-4 sm:p-5 lg:p-6 text-center space-y-1.5 sm:space-y-2">
            <div className="text-3xl sm:text-4xl font-bold text-chart-4">{correct}</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Correct</div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <button
            onClick={onTryAgain}
            className="flex-1 rounded-lg sm:rounded-xl border border-border bg-background px-4 py-3 sm:py-4 text-sm sm:text-base font-semibold text-foreground hover:bg-muted transition-colors"
          >
            Try Again
          </button>
          <button 
            className="flex-1 rounded-lg sm:rounded-xl bg-accent px-4 py-3 sm:py-4 text-sm sm:text-base font-semibold text-white hover:bg-accent/90 transition-colors"
          >
            View Leaderboard
          </button>
        </div>
      </div>
    </div>
  )
}