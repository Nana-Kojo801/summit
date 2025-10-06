import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { ArrowLeft, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import RoomHeader from './-components/room-header'
import PlayersSection from './-components/players-section'
import GameSettings from './-components/game-settings'
import ChatPanel from './-components/chat-panel'

export const Route = createFileRoute('/app/multiplayer/room/$id/')({
  component: RoomPage,
})

function RoomPage() {
  const navigate = useNavigate()
  const [isChatOpen, setIsChatOpen] = useState(false)

  const handleBack = () => {
    navigate({ to: '/app/multiplayer' })
  }

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm font-medium">Back to Lobby</span>
        </button>

        {/* Room Header */}
        <RoomHeader />

        {/* Chat Button - Fixed Position */}
        <button
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 p-3 sm:p-4 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-colors hover:scale-105 z-40"
        >
          <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>

        <div className="grid lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {/* Players Section */}
          <PlayersSection />

          {/* Game Settings Sidebar */}
          <GameSettings />
        </div>

        {/* Chat Slide-in Panel */}
        {isChatOpen && <ChatPanel setIsChatOpen={setIsChatOpen} />}
      </div>
    </div>
  )
}
