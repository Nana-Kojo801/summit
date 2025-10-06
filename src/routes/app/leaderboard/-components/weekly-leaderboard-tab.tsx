import { weeklyLeaders } from './-mock-data'
import LeaderboardCard from './leaderboard-card'

const WeeklyLeaderboardTab = () => {
  return (
    <div>
      <div className="mb-5 sm:mb-6 p-3 sm:p-4 rounded-lg lg:rounded-xl bg-chart-3/5 border border-chart-3/20">
        <p className="text-xs sm:text-sm text-muted-foreground text-center">
          <span className="font-semibold text-foreground">Weekly rankings</span>{' '}
          reset every Monday at midnight UTC
        </p>
      </div>

      <div className="space-y-2.5 sm:space-y-3">
        {weeklyLeaders.map((player, idx) => (
          <LeaderboardCard key={idx} {...player} />
        ))}
      </div>
    </div>
  )
}

export default WeeklyLeaderboardTab
