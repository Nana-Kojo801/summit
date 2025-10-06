import { createFileRoute } from '@tanstack/react-router'
import { Target, Play, ChevronRight } from 'lucide-react'
import { useEffect } from 'react'
import { usePractice } from './-components/practice-store'
import { OperationsPanel } from './-components/config/operations-panel'
import { DifficultyPanel } from './-components/config/difficulty-panel'
import { CustomSettingsPanel } from './-components/config/custom-settings-panel'
import { SummaryItem } from './-components/info/summary-item'
import { StatRow } from './-components/info/stat-row'
import { GameScreen } from './-components/game/game-screen'
import { ResultsScreen } from './-components/results-screen'

export const Route = createFileRoute('/app/practice/')({
  component: PracticePage,
})

function PracticePage() {
  const { 
    isPlaying,
    questions,
    selectedOperation,
    selectedDifficulty,
    minNumber,
    maxNumber,
    timeLimit,
    questionCount,
    sessionsToday,
    totalQuestions,
    accuracy,
    bestStreak,
    startSession
  } = usePractice()

  // Handle keyboard input
  useEffect(() => {
    if (isPlaying) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        startSession()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isPlaying, startSession])

  // Show results screen
  if (!isPlaying && questions.length > 0) {
    return <ResultsScreen />
  }

  // Show gameplay screen
  if (isPlaying) {
    return <GameScreen />
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 lg:mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Target className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">Practice Mode</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Sharpen your skills with customizable practice sessions. No pressure, no ELO impact.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <div className="lg:col-span-2 space-y-6">
          <OperationsPanel />
          <DifficultyPanel />
          <CustomSettingsPanel />
        </div>

        {/* Summary & Start Panel */}
        <div className="space-y-6">
          {/* Session Summary */}
          <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10 border border-primary/20 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-foreground mb-6">Session Summary</h3>
            
            <div className="space-y-4">
              <SummaryItem 
                icon={<Target className="h-4 w-4" />} 
                label="Operation" 
                value={selectedOperation.charAt(0).toUpperCase() + selectedOperation.slice(1)} 
              />
              <SummaryItem 
                icon={<Target className="h-4 w-4" />} 
                label="Difficulty" 
                value={selectedDifficulty.charAt(0).toUpperCase() + selectedDifficulty.slice(1)} 
              />
              <SummaryItem 
                icon={<Target className="h-4 w-4" />} 
                label="Number Range" 
                value={`${minNumber} - ${maxNumber}`} 
              />
              <SummaryItem 
                icon={<Target className="h-4 w-4" />} 
                label="Time Limit" 
                value={timeLimit === 0 ? 'No limit' : `${timeLimit}s`} 
              />
              <SummaryItem 
                icon={<Target className="h-4 w-4" />} 
                label="Questions" 
                value={`${questionCount}`} 
              />
            </div>

            <button 
              onClick={startSession}
              className="w-full mt-6 flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3.5 text-sm sm:text-base font-semibold text-primary-foreground hover:bg-primary/90 transition-colors group"
            >
              <Play className="h-4 w-4 sm:h-5 sm:w-5" />
              Start Practice
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <p className="text-xs text-center text-muted-foreground mt-4">
              Practice sessions don't affect your ELO rating
            </p>
          </div>

          {/* Quick Stats */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <h3 className="text-lg font-bold text-foreground mb-4">Your Practice Stats</h3>
            <div className="space-y-3">
              <StatRow label="Sessions Today" value={sessionsToday} />
              <StatRow label="Total Questions" value={totalQuestions} />
              <StatRow label="Avg. Accuracy" value={`${accuracy}%`} trend="+3%" />
              <StatRow label="Best Streak" value={bestStreak} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}



