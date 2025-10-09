import { ArrowLeft, Check, Clock } from 'lucide-react'
import { useGamePlayStore } from './game-play-store'
import { useEffect, useRef } from 'react'

const Header = ({ onExit }: { onExit: () => void }) => {
  const currentQuestionIndex = useGamePlayStore(
    (state) => state.currentQuestionIndex,
  )
  const questions = useGamePlayStore((state) => state.questions)
  const score = useGamePlayStore((state) => state.score)
  const gameState = useGamePlayStore((state) => state.gameState)
  const config = useGamePlayStore((state) => state.config)
  const timeRemaining = useGamePlayStore((state) => state.timeRemaining)
  const { setTimeRemaining, setGameState, setIsCorrect } = useGamePlayStore()

  const progress = ((currentQuestionIndex + 1) / questions.length) * 100

  const timerRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (
      gameState === "answer" &&
      timeRemaining > 0
    ) {
      timerRef.current = setInterval(() => {
        const newTime = Math.max(0, timeRemaining - 1)
        if (newTime === 0) {
          setIsCorrect(false)
          setGameState("result")
          clearInterval(timerRef.current!)
        }
        else setTimeRemaining(newTime)
      }, 1000)

      return () => {
        if (timerRef.current) clearInterval(timerRef.current)
      }
    }
  }, [
    gameState,
    timeRemaining,
  ])

  return (
    <div>
      <div className="flex items-center justify-between mb-3 lg:mb-4">
        <button
          onClick={onExit}
          className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-all"
        >
          <ArrowLeft className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
          <span className="text-xs lg:text-sm font-medium">Exit</span>
        </button>
        <div className="flex items-center gap-2 lg:gap-3">
          <div className="text-xs lg:text-sm font-medium text-muted-foreground">
            {currentQuestionIndex + 1}/{questions.length}
          </div>
          {(gameState !== 'countdown') && (
            <div className="flex items-center gap-1.5 px-2.5 lg:px-3 py-1 lg:py-1.5 rounded-lg bg-chart-3/10 text-chart-3 text-sm lg:text-base font-bold">
              <Check className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
              {score}
            </div>
          )}
          {config!.timeLimit > 0 && gameState === "answer" && (
            <div
              className={`flex items-center gap-1.5 px-2.5 lg:px-3 py-1 lg:py-1.5 rounded-lg font-mono text-sm lg:text-base font-bold ${
                timeRemaining < 10
                  ? 'bg-destructive/10 text-destructive animate-pulse'
                  : 'bg-primary/10 text-primary'
              }`}
            >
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
    </div>
  )
}

export default Header
