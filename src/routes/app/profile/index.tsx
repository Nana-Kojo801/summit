import { createFileRoute } from '@tanstack/react-router'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import ProfileHeader from './-components/profile-header'
import StatsTab from './-components/stats-tab/stats-tab'
import AchievementsTab from './-components/achievements-tab/achievements-tab'
import MatchesTab from './-components/matches-tab/matches-tab'

export const Route = createFileRoute('/app/profile/')({
  component: ProfilePage,
})

function ProfilePage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Profile Header */}
      <ProfileHeader />

      <Tabs defaultValue="stats" className="w-full">
        <TabsList className="w-full mb-5 sm:mb-6 h-11 sm:h-12">
          <TabsTrigger value="stats" className="flex-1 h-9 sm:h-10 text-sm">
            Stats
          </TabsTrigger>
          <TabsTrigger
            value="achievements"
            className="flex-1 h-9 sm:h-10 text-sm"
          >
            Achievements
          </TabsTrigger>
          <TabsTrigger value="matches" className="flex-1 h-9 sm:h-10 text-sm">
            Matches
          </TabsTrigger>
        </TabsList>

        {/* Stats Tab */}
        <TabsContent value="stats">
          <StatsTab />
        </TabsContent>

        {/* Achievements Tab */}
        <TabsContent value="achievements">
          <AchievementsTab />
        </TabsContent>

        {/* Matches Tab */}
        <TabsContent value="matches">
          <MatchesTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}
