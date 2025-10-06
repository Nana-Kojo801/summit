import { Search } from 'lucide-react'
import { useState } from 'react'
import RoomCard from './room-card'

const RoomsTab = () => {
    const [roomCode, setRoomCode] = useState('')
  return (
    <div className="space-y-4">
      {/* Join Private Room */}
      <div className="bg-card border border-border rounded-2xl p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-bold text-foreground mb-3 sm:mb-4">
          Join with Room Code
        </h3>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={roomCode}
            onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
            placeholder="Enter 6-digit code"
            className="flex-1 rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all uppercase text-center sm:text-left font-mono text-lg tracking-widest"
            maxLength={6}
          />
          <button className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all whitespace-nowrap">
            Join Room
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search public rooms..."
          className="w-full pl-9 sm:pl-10 pr-4 py-2.5 sm:py-3 rounded-lg border border-border bg-background text-sm sm:text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
        />
      </div>

      {/* Room List */}
      <div className="space-y-3">
        <RoomCard
          host="Alex Chen"
          hostElo={2145}
          players={1}
          maxPlayers={2}
          mode="Standard"
          isPrivate={false}
        />
        <RoomCard
          host="Sarah Kim"
          hostElo={1989}
          players={1}
          maxPlayers={2}
          mode="Speed Round"
          isPrivate={false}
        />
        <RoomCard
          host="Mike Ross"
          hostElo={1756}
          players={1}
          maxPlayers={2}
          mode="Expert"
          isPrivate={true}
        />
        <RoomCard
          host="Emma Stone"
          hostElo={2234}
          players={1}
          maxPlayers={2}
          mode="Standard"
          isPrivate={false}
        />
      </div>
    </div>
  )
}

export default RoomsTab
