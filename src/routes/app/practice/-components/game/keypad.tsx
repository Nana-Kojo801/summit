import { Delete } from 'lucide-react'
import { usePractice } from '../practice-store'

export function KeyPad() {
  const { userAnswer, handleKeypadInput, submitAnswer } = usePractice()

  return (
    <div className="max-w-[240px] lg:max-w-[320px] mx-auto space-y-2.5 lg:space-y-3">
      {/* Answer Display */}
      <div className="rounded-lg border border-border bg-background px-3 py-3 lg:py-4 min-h-[56px] lg:min-h-[70px] flex items-center justify-center">
        <div className="text-2xl lg:text-4xl font-bold text-foreground font-mono">
          {userAnswer || '0'}
        </div>
      </div>

      {/* Custom Keypad */}
      <div className="grid grid-cols-3 gap-1.5 lg:gap-2">
        {['7', '8', '9', '4', '5', '6', '1', '2', '3'].map((num) => (
          <button
            key={num}
            onClick={() => handleKeypadInput(num)}
            className="aspect-square rounded-lg bg-muted hover:bg-muted/70 active:scale-95 transition-all text-base lg:text-xl font-bold text-foreground"
          >
            {num}
          </button>
        ))}
        <button
          onClick={() => handleKeypadInput('-')}
          className="aspect-square rounded-lg bg-muted hover:bg-muted/70 active:scale-95 transition-all text-sm lg:text-base font-bold text-foreground"
        >
          +/−
        </button>
        <button
          onClick={() => handleKeypadInput('0')}
          className="aspect-square rounded-lg bg-muted hover:bg-muted/70 active:scale-95 transition-all text-base lg:text-xl font-bold text-foreground"
        >
          0
        </button>
        <button
          onClick={() => handleKeypadInput('backspace')}
          className="aspect-square rounded-lg bg-muted hover:bg-muted/70 active:scale-95 transition-all flex items-center justify-center"
        >
          <Delete className="h-3.5 w-3.5 lg:h-5 lg:w-5 text-foreground" />
        </button>
      </div>

      {/* Submit Button */}
      <button
        onClick={submitAnswer}
        disabled={!userAnswer}
        className="w-full rounded-lg bg-primary px-3 py-2 lg:py-3 text-xs lg:text-base font-bold text-white transition-colors hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Submit
      </button>
    </div>
  )
}