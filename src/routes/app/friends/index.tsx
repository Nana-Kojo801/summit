import { createFileRoute } from '@tanstack/react-router'
import { Users } from 'lucide-react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { useState } from 'react'
import Stats from './-components/stats'
import FriendsTab from './-components/friends-tab/friends-tab'
import { friends, pendingRequests } from './-mock-data'
import RequestTab from './-components/-request-tab/request-tab'
import FindTab from './-components/-find-tab/find-tab'
import ChatPanel from './-components/chat-panel'

export const Route = createFileRoute('/app/friends/')({
  component: FriendsPage,
})

function FriendsPage() {
  const [chatOpen, setChatOpen] = useState(false)
  const [activeFriend, setActiveFriend] = useState<any>(null)

  const openChat = (friend: any) => {
    setActiveFriend(friend)
    setChatOpen(true)
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-1.5 sm:p-2 rounded-lg bg-accent/10">
            <Users className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">
            Friends
          </h1>
        </div>
        <p className="text-sm lg:text-base text-muted-foreground">
          Connect and compete with friends
        </p>
      </div>

      <Stats />

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="w-full mb-5 sm:mb-6 h-11 sm:h-12">
          <TabsTrigger value="all" className="flex-1 h-9 sm:h-10 text-sm">
            All ({friends.length})
          </TabsTrigger>
          <TabsTrigger value="requests" className="flex-1 h-9 sm:h-10 text-sm">
            Requests ({pendingRequests.length})
          </TabsTrigger>
          <TabsTrigger value="find" className="flex-1 h-9 sm:h-10 text-sm">
            Find
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <FriendsTab openChat={openChat} />
        </TabsContent>

        <TabsContent value="requests">
          <RequestTab />
        </TabsContent>

        <TabsContent value="find">
          <FindTab />
        </TabsContent>
      </Tabs>

      {/* Chat Slide-in Panel */}
      {chatOpen && activeFriend && (
        <ChatPanel friend={activeFriend} onClose={() => setChatOpen(false)} />
      )}
    </div>
  )
}
