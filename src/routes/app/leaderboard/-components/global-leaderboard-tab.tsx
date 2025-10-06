import { globalLeaders } from './-mock-data'
import LeaderboardCard from './leaderboard-card'

const GlobalLeaderBoardTab = () => {
  return (
    <div>
      <div className="space-y-2.5 sm:space-y-3">
        {globalLeaders.map((player, idx) => (
          <LeaderboardCard
            key={idx}
            {...player}
            isCurrentUser={player.rank === 8}
          />
        ))}
      </div>

      {/* Your Position */}
      <div className="mt-5 sm:mt-6 relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t-2 border-dashed border-border"></div>
        </div>
        <div className="relative flex justify-center">
          <span className="bg-background px-3 sm:px-4 py-1 text-[10px] sm:text-xs font-medium text-muted-foreground rounded-full border border-border">
            Your Position
          </span>
        </div>
      </div>

      <div className="mt-3 sm:mt-4">
        <LeaderboardCard
          rank={342}
          username="You"
          elo={1845}
          change={28}
          streak={5}
          gamesWon={87}
          avatar="YO"
          isCurrentUser={true}
        />
      </div>
    </div>
  )
}

export default GlobalLeaderBoardTab
