import { Clock, Check, ArrowLeft } from 'lucide-react'
import { usePractice } from '../practice-store'
import { SequenceDisplay } from './sequence-display'
import { KeyPad } from './keypad'
import { ResultDisplay } from './result-display'

export function GameScreen() {
  const { 
    questions,
    currentQuestion,
    timeLimit,
    timeRemaining,
    isShowingSequence,
    showResult,
    score,
    exitSession
  } = usePractice()

  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="min-h-screen flex flex-col p-3 lg:p-6">
      <div className="max-w-2xl mx-auto w-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 lg:mb-4">
          <button 
            onClick={exitSession} 
            className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-all"
          >
            <ArrowLeft className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
            <span className="text-xs lg:text-sm font-medium">Exit</span>
          </button>
          <div className="flex items-center gap-2 lg:gap-3">
            <div className="text-xs lg:text-sm font-medium text-muted-foreground">
              {currentQuestion + 1}/{questions.length}
            </div>
            {timeLimit > 0 && !isShowingSequence && (
              <div className={`flex items-center gap-1.5 px-2.5 lg:px-3 py-1 lg:py-1.5 rounded-lg font-mono text-sm lg:text-base font-bold ${
                timeRemaining < 10 
                  ? 'bg-destructive/10 text-destructive animate-pulse' 
                  : 'bg-primary/10 text-primary'
              }`}>
                <Clock className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
                {timeRemaining}s
              </div>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 lg:h-2 bg-muted rounded-full overflow-hidden mb-4 lg:mb-6">
          <div 
            className="h-full bg-gradient-to-r from-primary via-accent to-chart-4 transition-all duration-500" 
            style={{ width: `${progress}%` }} 
          />
        </div>

        {/* Main Display */}
        <div className="flex-1 flex items-center justify-center mb-4 lg:mb-6">
          <div className="w-full">
            {isShowingSequence ? (
              <SequenceDisplay />
            ) : (
              <div className="bg-card border border-border rounded-2xl lg:rounded-3xl p-4 lg:p-8 text-center">
                <div className="text-xs lg:text-sm font-medium text-muted-foreground mb-3 lg:mb-4">
                  What's the result?
                </div>
                
                {!showResult ? <KeyPad /> : <ResultDisplay />}
              </div>
            )}

            {/* Score */}
            <div className="mt-4 lg:mt-5 text-center">
              <div className="inline-flex items-center gap-2 lg:gap-3 px-4 lg:px-5 py-2 lg:py-2.5 rounded-xl lg:rounded-2xl bg-card border border-border">
                <Check className="h-4 w-4 lg:h-5 lg:w-5 text-chart-3" />
                <span className="text-lg lg:text-xl font-bold text-foreground">{score}</span>
                <span className="text-xs lg:text-sm text-muted-foreground">correct</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}