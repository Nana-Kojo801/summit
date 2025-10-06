import { Play, ArrowRight, Flame, Calendar } from 'lucide-react'
import { StatsGrid } from './stats-grid'

interface ReadyScreenProps {
  onStart: () => void
}

export function ReadyScreen({ onStart }: ReadyScreenProps) {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-6 lg:p-8">
      <div className="w-full max-w-2xl">
        {/* Hero Section */}
        <div className="text-center mb-12 space-y-6">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-accent/10 border border-accent/20">
            <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
            <span className="text-xs sm:text-sm font-semibold text-accent">Today's Challenge</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Daily Mental Math
          </h1>
          
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-lg mx-auto">
            10 sequences. 2 minutes. Remember the numbers and calculate the result.
          </p>
        </div>

        <StatsGrid
          items={[
            { value: '10', label: 'Sequences' },
            { value: '2:00', label: 'Time Limit', highlight: 'primary' },
            { value: '1K', label: 'Max Points', highlight: 'chart-4' }
          ]}
        />

        {/* CTA */}
        <button
          onClick={onStart}
          className="w-full flex items-center justify-center gap-2 sm:gap-3 rounded-xl sm:rounded-2xl bg-accent px-4 py-4 sm:py-5 lg:py-6 text-base sm:text-lg lg:text-xl font-bold text-white hover:bg-accent/90 transition-colors group"
        >
          <Play className="h-5 w-5 sm:h-6 sm:w-6" />
          <span>Start Challenge</span>
          <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6 group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Info Text */}
        <div className="mt-6 sm:mt-8 flex items-center justify-center gap-2 text-xs sm:text-sm text-muted-foreground">
          <Flame className="h-4 w-4 text-destructive" />
          <span>Build streaks for bonus points!</span>
        </div>
      </div>
    </div>
  )
}