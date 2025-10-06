import { Link } from '@tanstack/react-router'
import { Calendar, Clock, ChevronRight, Play } from 'lucide-react'

const DailyChallengePreview = () => {
  return (
    <div className="lg:col-span-2">
      <div className="bg-card border border-border rounded-xl lg:rounded-2xl p-4 sm:p-5 lg:p-6">
        <div className="flex items-center justify-between mb-4 sm:mb-5">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="p-2 rounded-lg bg-accent/10">
              <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg lg:text-xl font-bold text-foreground">
                Today's Challenge
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                10 sequences in 2 minutes
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground">
            <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="hidden xs:inline">Ends in </span>8h 23m
          </div>
        </div>

        {/* Challenge Preview */}
        <div className="bg-accent/5 rounded-lg lg:rounded-xl p-4 sm:p-5 mb-4 border border-accent/20">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-muted-foreground">
              Sequence 1 of 10
            </span>
            <span className="text-sm font-semibold text-accent">
              +50 points
            </span>
          </div>
          <div className="text-center py-4 sm:py-6">
            <p className="text-sm text-muted-foreground mb-3">
              Remember the sequence:
            </p>
            <div className="flex items-center justify-center gap-2 mb-4 sm:mb-5 flex-wrap">
              <span className="text-2xl sm:text-3xl font-bold text-foreground">
                5
              </span>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
              <span className="text-2xl sm:text-3xl font-bold text-foreground">
                -3
              </span>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
              <span className="text-2xl sm:text-3xl font-bold text-foreground">
                ×2
              </span>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
              <span className="text-2xl sm:text-3xl font-bold text-foreground">
                7
              </span>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
              <span className="text-2xl sm:text-3xl font-bold text-foreground">
                ÷3
              </span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Then input the final result
            </p>

            {/* Keypad Preview */}
            <div className="max-w-[180px] mx-auto">
              <div className="grid grid-cols-3 gap-1.5">
                {['7', '8', '9', '4', '5', '6', '1', '2', '3'].map((num) => (
                  <div
                    key={num}
                    className="aspect-square rounded-md bg-background border border-border flex items-center justify-center text-sm font-semibold text-foreground"
                  >
                    {num}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Link
          to="/app/daily"
          className="flex items-center justify-center gap-2 w-full rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-white hover:bg-accent/90 transition-colors group"
        >
          <Play className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          Start Challenge
          <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  )
}

export default DailyChallengePreview
