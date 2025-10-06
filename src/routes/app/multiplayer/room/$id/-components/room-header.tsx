import { useState } from 'react'
import { Route } from '..'
import { Check, Copy, Users, Target } from 'lucide-react'
import { players, roomSettings } from '../-mock-data'

const RoomHeader = () => {
  const { id } = Route.useParams()
  const [copied, setCopied] = useState(false)

  const roomCode = id.toUpperCase()

  const handleCopyCode = () => {
    navigator.clipboard.writeText(roomCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }


  return (
    <div className="bg-card border border-border rounded-lg lg:rounded-2xl p-4 sm:p-5 lg:p-6 mb-6">
      <div className="text-center mb-4 sm:mb-5 lg:mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
          Game Room
        </h1>
        <p className="text-sm text-muted-foreground mb-4">
          Waiting for players to join
        </p>

        {/* Room Code */}
        <div className="inline-flex items-center gap-2.5 sm:gap-3 px-5 sm:px-6 py-3 rounded-lg lg:rounded-xl bg-muted border border-border">
          <span className="text-xs text-muted-foreground">Room Code:</span>
          <span className="text-2xl font-bold font-mono text-foreground tracking-wider">
            {roomCode}
          </span>
          <button
            onClick={handleCopyCode}
            className="p-2 hover:bg-background rounded-lg transition-colors"
          >
            {copied ? (
              <Check className="h-5 w-5 text-chart-3" />
            ) : (
              <Copy className="h-5 w-5 text-muted-foreground" />
            )}
          </button>
        </div>
      </div>

      {/* Room Status */}
      <div className="flex items-center justify-center gap-5 text-sm">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-primary" />
          <span className="text-muted-foreground">
            <span className="font-semibold text-foreground">
              {players.filter((p) => !p.isEmpty).length}
            </span>
            /2 Players
          </span>
        </div>
        <div className="h-4 w-px bg-border" />
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-accent" />
          <span className="text-muted-foreground">{roomSettings.mode}</span>
        </div>
      </div>
    </div>
  )
}

export default RoomHeader
