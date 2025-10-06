import { createFileRoute } from '@tanstack/react-router'
import { Swords } from 'lucide-react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import QuickPlayTab from './-components/quick-play-tab/quick-play-tab'
import RoomsTab from './-components/rooms-tab/rooms-tab'
import CreateRoomTab from './-components/create-room-tab/create-room-tab'

export const Route = createFileRoute('/app/multiplayer/')({
  component: MultiplayerPage,
})

function MultiplayerPage() {
  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-gradient-to-br from-chart-5 to-chart-5/70">
            <Swords className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-2xl lg:text-4xl font-bold text-foreground">
            Multiplayer
          </h1>
        </div>
        <p className="text-sm lg:text-base text-muted-foreground">
          Compete against players worldwide
        </p>
      </div>

      <Tabs defaultValue="quick" className="w-full">
        <TabsList className="w-full mb-6 h-12">
          <TabsTrigger value="quick" className="flex-1 h-10">
            Quick Play
          </TabsTrigger>
          <TabsTrigger value="rooms" className="flex-1 h-10">
            Rooms
          </TabsTrigger>
          <TabsTrigger value="create" className="flex-1 h-10">
            Create
          </TabsTrigger>
        </TabsList>

        {/* Quick Play */}
        <TabsContent value="quick">
          <QuickPlayTab />
        </TabsContent>

        {/* Browse Rooms */}
        <TabsContent value="rooms">
          <RoomsTab />
        </TabsContent>

        {/* Create Room */}
        <TabsContent value="create">
          <CreateRoomTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}
