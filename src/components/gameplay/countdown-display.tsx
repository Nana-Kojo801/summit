import { useEffect, useRef, useState } from 'react'
import { useGamePlayStore } from './game-play-store'

export function CountdownDisplay() {
  const {
    setGameState,
    setCurrentSequenceIndex,
    setQuestionStartTime,
  } = useGamePlayStore()
  const [countdownValue, setCountdownValue] = useState(3)
  const countdownRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    let count = 3
    countdownRef.current = setInterval(() => {
      count -= 1
      setCountdownValue(count)

      if (count === 0) {
        if (countdownRef.current) clearInterval(countdownRef.current)
        setGameState('sequence')
        setCurrentSequenceIndex(0)
        setQuestionStartTime(Date.now())
      }
    }, 1000)
  }, [])

  return (
    <div className="bg-card border border-border rounded-2xl lg:rounded-3xl p-6 lg:p-12 text-center min-h-[280px] lg:min-h-[320px] flex items-center justify-center">
      <div className="animate-in zoom-in duration-300">
        <div className="text-8xl lg:text-9xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
          {countdownValue === 0 ? 'Go!!' : countdownValue}
        </div>
      </div>
    </div>
  )
}
