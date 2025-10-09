import type { GameResult } from './types'
import { CountdownDisplay } from './countdown-display'
import { SequenceDisplay } from './sequence-display'
import { ResultDisplay } from './result-display'
import { useGamePlayStore } from './game-play-store'
import UserAnswerDisplay from './user-answer-display'
import { useEffect } from 'react'
import Header from './header'
import { FinishedPage } from './finished-page'

interface GameplayProps {
  onExit: () => void
  onFinish: (results: GameResult) => void
}

export function Gameplay({ onExit, onFinish }: GameplayProps) {
  const gameState = useGamePlayStore((state) => state.gameState)
  const config = useGamePlayStore((state) => state.config)
  const { setGameState, getResults, reset } = useGamePlayStore()

  // Show results when finished
  if (gameState === 'finished') {
    onFinish(getResults())
  }

  useEffect(() => {
    if (!config) {
      console.log('lol no config')
      onExit()
      reset()
      return
    }
    setGameState('countdown')
  }, [])

  return (
    <div className="min-h-screen flex flex-col p-3 lg:p-6">
      <div className="max-w-2xl mx-auto w-full">
        {/* Header */}
        {gameState !== 'finished' && <Header onExit={onExit} />}

        {/* Main Display */}
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full">
            {gameState === 'countdown' && <CountdownDisplay />}
            {gameState === 'sequence' && <SequenceDisplay />}
            {gameState === 'answer' && <UserAnswerDisplay />}
            {gameState === 'result' && <ResultDisplay />}
            {gameState === 'finished' && <FinishedPage onExit={onExit} />}
          </div>
        </div>
      </div>
    </div>
  )
}
