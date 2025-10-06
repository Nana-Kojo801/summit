import { Clock, Flame } from 'lucide-react'
import { Star } from 'lucide-react'
import { ProgressBar } from './progress-bar'
import { SequenceDisplay } from './sequence-display'
import { NumberPad } from './number-pad'
import { ResultDisplay } from './result-display'
import { Trophy } from 'lucide-react'

interface GameScreenProps {
  currentQuestion: number
  totalQuestions: number
  streak: number
  time: number
  question: {
    sequence: Array<{ value: number; operation: string }>
    display: string
    answer: number
  }
  isShowingSequence: boolean
  currentSequenceIndex: number
  showResult: boolean
  isCorrect: boolean
  userAnswer: string
  score: number
  onAnswer: (answer: string) => void
  onSubmit: () => void
}

export function GameScreen({
  currentQuestion,
  totalQuestions,
  streak,
  time,
  question,
  isShowingSequence,
  currentSequenceIndex,
  showResult,
  isCorrect,
  userAnswer,
  score,
  onAnswer,
  onSubmit
}: GameScreenProps) {
  const progress = ((currentQuestion + 1) / totalQuestions) * 100

  const handleKeypadInput = (key: string) => {
    if (key === 'backspace') {
      onAnswer(userAnswer.slice(0, -1))
    } else if (key === '-') {
      if (userAnswer.startsWith('-')) {
        onAnswer(userAnswer.slice(1))
      } else {
        onAnswer('-' + userAnswer.replace('-', ''))
      }
    } else {
      if (userAnswer === '0' || userAnswer === '-0') {
        onAnswer(userAnswer.startsWith('-') ? '-' + key : key)
      } else {
        onAnswer(userAnswer + key)
      }
    }
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col p-6 lg:p-8">
      {/* Top Bar */}
      <div className="max-w-4xl mx-auto w-full mb-8">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-card border border-border">
              <span className="text-sm text-muted-foreground">Sequence</span>
              <span className="text-sm font-bold text-foreground">{currentQuestion + 1}/{totalQuestions}</span>
            </div>
            {streak > 0 && (
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-destructive/10 to-chart-4/10 border border-destructive/20 animate-in slide-in-from-left">
                <Flame className="h-4 w-4 text-destructive" />
                <span className="text-sm font-bold text-foreground">{streak} streak!</span>
              </div>
            )}
          </div>
          <div className={`flex items-center gap-3 px-5 py-2.5 rounded-xl font-mono text-lg font-bold transition-all ${time < 30 ? `bg-destructive/10 text-destructive animate-pulse` : `bg-primary/10 text-primary`}`}>
            <Clock className="h-5 w-5" />
            {Math.floor(time / 60)}:{(time % 60).toString().padStart(2, '0')}
          </div>
        </div>
      </div>

      <ProgressBar progress={progress} />

      {/* Main Display */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-2xl">
          {isShowingSequence ? (
            <SequenceDisplay
              sequence={question.sequence}
              currentIndex={currentSequenceIndex}
            />
          ) : (
            <div className="rounded-2xl lg:rounded-3xl bg-card border border-border p-5 sm:p-6 lg:p-10">
              <div className="text-center mb-5 sm:mb-6">
                {/* Score Badge */}
                <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-chart-4/10 text-chart-4 border border-chart-4/20 font-bold mb-3 sm:mb-4">
                  <Star className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span className="text-xs sm:text-sm">{50 + currentQuestion * 10}pts</span>
                </div>
                <div className="text-xs sm:text-sm font-medium text-muted-foreground uppercase tracking-wider">
                  What's the result?
                </div>
              </div>
              
              {!showResult ? (
                <NumberPad
                  userAnswer={userAnswer}
                  onNumber={(num) => handleKeypadInput(num)}
                  onBackspace={() => handleKeypadInput('backspace')}
                  onToggleSign={() => handleKeypadInput('-')}
                  onSubmit={onSubmit}
                />
              ) : (
                <ResultDisplay
                  isCorrect={isCorrect}
                  answer={question.answer}
                  sequence={question.display}
                />
              )}
            </div>
          )}

          {/* Score */}
          <div className="mt-5 sm:mt-6 text-center">
            <div className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl bg-card border border-border">
              <Trophy className="h-4 w-4 sm:h-5 sm:w-5 text-chart-4" />
              <span className="text-lg sm:text-xl font-bold text-foreground">{score}</span>
              <span className="text-xs sm:text-sm text-muted-foreground">points</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}