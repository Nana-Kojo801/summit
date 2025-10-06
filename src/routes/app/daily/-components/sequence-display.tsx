interface SequenceDisplayProps {
  sequence: Array<{ value: number; operation: string }>
  currentIndex: number
}

export function SequenceDisplay({ sequence, currentIndex }: SequenceDisplayProps) {
  return (
    <div className="rounded-2xl lg:rounded-3xl bg-card border border-border p-6 sm:p-8 lg:p-12 text-center min-h-[260px] sm:min-h-[300px] lg:min-h-[320px] flex items-center justify-center">
      <div className="space-y-4 lg:space-y-6">
        <div className="text-xs sm:text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Remember the sequence
        </div>
        {currentIndex > 0 && currentIndex <= sequence.length ? (
          <div className="animate-in zoom-in duration-300">
            <div className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-3 sm:mb-4">
              {sequence[currentIndex - 1].operation === 'start' 
                ? sequence[currentIndex - 1].value
                : sequence[currentIndex - 1].operation === ''
                ? sequence[currentIndex - 1].value // Don't show + for positive numbers
                : `${sequence[currentIndex - 1].operation}${sequence[currentIndex - 1].value}`
              }
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground">
              {currentIndex} of {sequence.length}
            </div>
          </div>
        ) : (
          <div className="text-2xl sm:text-3xl text-muted-foreground">Get ready...</div>
        )}
      </div>
    </div>
  )
}