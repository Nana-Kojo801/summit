import { createFileRoute } from '@tanstack/react-router'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { useState } from 'react'
import PageHeader from './-components/page-header'
import Stats from './-components/stats'
import OverviewTab from './-components/overview-tab/overview-tab'
import AchievementsTab from './-components/achievements-tab/achievements-tab'

export const Route = createFileRoute('/app/analytics/')({
  component: AnalyticsPage,
})

function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('7days')

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <PageHeader timeRange={timeRange} setTimeRange={setTimeRange} />

      <Stats />

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full mb-5 sm:mb-6 h-11 sm:h-12">
          <TabsTrigger value="overview" className="flex-1 h-9 sm:h-10 text-sm">Overview</TabsTrigger>
          <TabsTrigger value="achievements" className="flex-1 h-9 sm:h-10 text-sm">Achievements</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <OverviewTab />
        </TabsContent>

        <TabsContent value="achievements">
          <AchievementsTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}
