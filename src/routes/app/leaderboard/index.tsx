import { createFileRoute } from '@tanstack/react-router'
import { Trophy } from 'lucide-react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import StatsOverview from './-components/stats-overview'
import GlobalLeaderBoardTab from './-components/global-leaderboard-tab'
import WeeklyLeaderboardTab from './-components/weekly-leaderboard-tab'
import FriendsTab from './-components/friends-tab'

export const Route = createFileRoute('/app/leaderboard/')({
  component: LeaderboardPage,
})


function LeaderboardPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-chart-4/10">
            <Trophy className="h-6 w-6 text-chart-4" />
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">Leaderboard</h1>
        </div>
        <p className="text-sm text-muted-foreground">Compete with the best mental math players</p>
      </div>

      {/* Stats Overview */}
      <StatsOverview />

      <Tabs defaultValue="global" className="w-full">
        <TabsList className="w-full mb-5 sm:mb-6 h-11 sm:h-12">
          <TabsTrigger value="global" className="flex-1 h-9 sm:h-10 text-sm">Global</TabsTrigger>
          <TabsTrigger value="weekly" className="flex-1 h-9 sm:h-10 text-sm">This Week</TabsTrigger>
          <TabsTrigger value="friends" className="flex-1 h-9 sm:h-10 text-sm">Friends</TabsTrigger>
        </TabsList>

        {/* Global Leaderboard */}
        <TabsContent value="global">
          <GlobalLeaderBoardTab />
        </TabsContent>

        {/* Weekly Leaderboard */}
        <TabsContent value="weekly">
          <WeeklyLeaderboardTab />
        </TabsContent>

        {/* Friends Leaderboard */}
        <TabsContent value="friends">
          <FriendsTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}
