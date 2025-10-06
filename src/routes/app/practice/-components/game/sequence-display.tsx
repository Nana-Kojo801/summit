import { usePractice } from '../practice-store'
import { Clock } from 'lucide-react'

export function SequenceDisplay() {
  const { 
    currentQuestion,
    questions,
    currentSequenceIndex,
    isShowingSequence 
  } = usePractice()

  const question = questions[currentQuestion]

  return (
    <div className="bg-card border border-border rounded-2xl lg:rounded-3xl p-6 lg:p-12 text-center min-h-[280px] lg:min-h-[320px] flex items-center justify-center">
      <div className="space-y-4 lg:space-y-6">
        <div className="text-xs lg:text-sm font-medium text-muted-foreground">Remember the sequence</div>
        {currentSequenceIndex > 0 && currentSequenceIndex <= question.sequence.length ? (
          <div className="animate-in zoom-in duration-300">
            <div className="text-6xl lg:text-7xl font-bold text-foreground mb-3 lg:mb-4">
              {question.sequence[currentSequenceIndex - 1].operation === 'start' 
                ? question.sequence[currentSequenceIndex - 1].value
                : question.sequence[currentSequenceIndex - 1].operation === ''
                ? question.sequence[currentSequenceIndex - 1].value
                : `${question.sequence[currentSequenceIndex - 1].operation}${question.sequence[currentSequenceIndex - 1].value}`
              }
            </div>
            <div className="text-xs lg:text-sm text-muted-foreground">
              {currentSequenceIndex} of {question.sequence.length}
            </div>
          </div>
        ) : (
          <div className="text-2xl lg:text-3xl text-muted-foreground">Get ready...</div>
        )}
      </div>
    </div>
  )
}