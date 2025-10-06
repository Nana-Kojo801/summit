import { useState } from 'react'
import { players } from '../-mock-data'
import PlayerCard from './player-card'

const PlayersSection = () => {
  const [isReady, setIsReady] = useState(false)
  const isHost = true

  
  const handleStart = () => {
    // TODO: Start the game
    console.log('Starting game...')
  }
  return (
    <div className="lg:col-span-2 space-y-3 sm:space-y-4">
      <h2 className="text-base sm:text-lg font-bold text-foreground">
        Players
      </h2>

      <div className="space-y-2.5 sm:space-y-3">
        {players.map((player) => (
          <PlayerCard
            key={player.id}
            {...player}
            isCurrentUser={player.username === 'You'}
          />
        ))}
      </div>

      {/* Ready Status */}
      {!isHost && (
        <div className="bg-card border border-border rounded-lg lg:rounded-2xl p-4 sm:p-5 lg:p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-foreground mb-0.5 sm:mb-1">
                Ready to Play?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Let the host know you're ready
              </p>
            </div>
            <button
              onClick={() => setIsReady(!isReady)}
              className={`px-4 sm:px-5 lg:px-6 py-2.5 sm:py-3 rounded-lg text-sm font-semibold transition-colors ${
                isReady
                  ? 'bg-chart-3/10 text-chart-3 border border-chart-3'
                  : 'bg-primary text-primary-foreground hover:bg-primary/90'
              }`}
            >
              {isReady ? 'Ready!' : 'Ready Up'}
            </button>
          </div>
        </div>
      )}

      {/* Host Controls */}
      {isHost && (
        <div className="bg-card border border-border rounded-lg lg:rounded-2xl p-4 sm:p-5 lg:p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-foreground mb-0.5 sm:mb-1">
                Start Game
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Wait for all players to be ready
              </p>
            </div>
            <button
              onClick={handleStart}
              disabled={players.some((p) => p.isEmpty)}
              className="w-full sm:w-auto px-4 sm:px-5 lg:px-6 py-2.5 sm:py-3 rounded-lg bg-primary text-primary-foreground font-bold text-sm shadow-lg transition-colors hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Start Game
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default PlayersSection
