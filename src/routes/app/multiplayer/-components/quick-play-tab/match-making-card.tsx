import { Zap } from 'lucide-react'
import { useState } from 'react'

const MatchMakingCard = () => {
  const [isSearching, setIsSearching] = useState(false)
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-card via-card to-card/80 border border-border p-6 sm:p-8">
      <div className="absolute inset-0 bg-gradient-to-br from-chart-5/10 via-transparent to-primary/10 pointer-events-none" />
      <div className="relative text-center space-y-4 sm:space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-chart-5/10 border border-chart-5/20">
          <Zap className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-chart-5" />
          <span className="text-xs sm:text-sm font-semibold text-chart-5">
            Quick Match
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">
          Find Your Opponent
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground max-w-md mx-auto">
          Get matched with a player near your skill level
        </p>

        {!isSearching ? (
          <button
            onClick={() => setIsSearching(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-xl bg-gradient-to-r from-chart-5 to-primary text-white font-bold text-base sm:text-lg shadow-lg shadow-chart-5/20 transition-all active:scale-95"
          >
            <Zap className="h-5 w-5 sm:h-6 sm:w-6" />
            Start Matchmaking
          </button>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2">
              <div
                className="h-2 w-2 rounded-full bg-chart-5 animate-bounce"
                style={{ animationDelay: '0ms' }}
              />
              <div
                className="h-2 w-2 rounded-full bg-chart-5 animate-bounce"
                style={{ animationDelay: '150ms' }}
              />
              <div
                className="h-2 w-2 rounded-full bg-chart-5 animate-bounce"
                style={{ animationDelay: '300ms' }}
              />
            </div>
            <p className="text-sm text-muted-foreground">
              Searching for opponent...
            </p>
            <button
              onClick={() => setIsSearching(false)}
              className="px-6 py-2 rounded-lg border-2 border-border text-foreground text-sm font-medium hover:border-destructive hover:text-destructive transition-all"
            >
              Cancel
            </button>
          </div>
        )}

        <div className="pt-4 grid grid-cols-3 gap-2 sm:gap-4">
          <div className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border">
            <div className="text-lg sm:text-2xl font-bold text-foreground mb-0.5 sm:mb-1">
              ±15
            </div>
            <div className="text-[10px] sm:text-xs text-muted-foreground">
              ELO Range
            </div>
          </div>
          <div className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border">
            <div className="text-lg sm:text-2xl font-bold text-foreground mb-0.5 sm:mb-1">
              1v1
            </div>
            <div className="text-[10px] sm:text-xs text-muted-foreground">
              Players
            </div>
          </div>
          <div className="p-3 sm:p-4 rounded-xl bg-muted/50 border border-border">
            <div className="text-lg sm:text-2xl font-bold text-foreground mb-0.5 sm:mb-1">
              10
            </div>
            <div className="text-[10px] sm:text-xs text-muted-foreground">
              Questions
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MatchMakingCard
