import { createFileRoute } from '@tanstack/react-router'
import StatsGrid from './-components/stats-grid'
import QuickActions from './-components/quick-actions'
import DailyChallengePreview from './-components/daily-challenge-preview'
import LeaderboardPreview from './-components/leaderboard-preview'
import RecentMatches from './-components/recent-matches'
import RecentAchievements from './-components/recent-achievements'
import useUser from '@/hooks/use-user'

export const Route = createFileRoute('/app/')({
  component: Dashboard,
})

function Dashboard() {
  const user = useUser()
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-5 sm:space-y-6 lg:space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-2">
          Welcome back, {user.username}
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Ready to sharpen your mental math skills today?
        </p>
      </div>

      {/* Stats Grid */}
      <StatsGrid />

      {/* Quick Actions */}
      <QuickActions />

      <div className="grid lg:grid-cols-3 gap-5 sm:gap-6">
        {/* Daily Challenge Preview */}
        <DailyChallengePreview />

        {/* Leaderboard Preview */}
        <LeaderboardPreview />
      </div>

      {/* Recent Activity & Achievements */}
      <div className="grid lg:grid-cols-2 gap-5 sm:gap-6">
        {/* Recent Matches */}
        <RecentMatches />

        {/* Recent Achievements */}
        <RecentAchievements />
      </div>
    </div>
  )
}
