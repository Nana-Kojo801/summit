import { Delete } from 'lucide-react'

interface NumberPadProps {
  onNumber: (num: string) => void
  onBackspace: () => void
  onToggleSign: () => void
  onSubmit: () => void
  userAnswer: string
  disabled?: boolean
}

export function NumberPad({ onNumber, onBackspace, onToggleSign, onSubmit, userAnswer, disabled }: NumberPadProps) {
  return (
    <div className="max-w-[240px] sm:max-w-[280px] lg:max-w-[360px] mx-auto space-y-3 lg:space-y-4">
      {/* Answer Display */}
      <div className="rounded-xl border border-border bg-background px-3 sm:px-4 py-3 sm:py-4 lg:py-5 min-h-[56px] sm:min-h-[64px] lg:min-h-[80px] flex items-center justify-center">
        <div className="text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground font-mono">
          {userAnswer || '0'}
        </div>
      </div>

      {/* Custom Keypad */}
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2 lg:gap-3">
        {['7', '8', '9', '4', '5', '6', '1', '2', '3'].map((num) => (
          <button
            key={num}
            onClick={() => onNumber(num)}
            className="aspect-square rounded-lg sm:rounded-xl bg-muted hover:bg-muted/70 active:scale-95 transition-all text-lg sm:text-xl lg:text-2xl font-bold text-foreground"
          >
            {num}
          </button>
        ))}
        <button
          onClick={onToggleSign}
          className="aspect-square rounded-lg sm:rounded-xl bg-muted hover:bg-muted/70 active:scale-95 transition-all text-sm sm:text-base lg:text-xl font-bold text-foreground"
        >
          +/−
        </button>
        <button
          onClick={() => onNumber('0')}
          className="aspect-square rounded-lg sm:rounded-xl bg-muted hover:bg-muted/70 active:scale-95 transition-all text-lg sm:text-xl lg:text-2xl font-bold text-foreground"
        >
          0
        </button>
        <button
          onClick={onBackspace}
          className="aspect-square rounded-lg sm:rounded-xl bg-muted hover:bg-muted/70 active:scale-95 transition-all flex items-center justify-center"
        >
          <Delete className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-foreground" />
        </button>
      </div>

      {/* Submit Button */}
      <button
        onClick={onSubmit}
        disabled={!userAnswer || disabled}
        className="w-full rounded-lg sm:rounded-xl bg-accent px-4 py-3 lg:py-4 text-sm sm:text-base lg:text-lg font-bold text-white hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Submit Answer
      </button>
    </div>
  )
}