import { XIcon, Send } from 'lucide-react'
import { useState } from 'react'
import ChatMessage from './chat-message'

export default function ChatPanel({ friend, onClose }: any) {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'them',
      text: 'Hey! Want to play a quick match?',
      time: '10:23 AM',
    },
    {
      id: 2,
      sender: 'me',
      text: 'Sure! Let me finish this practice session first.',
      time: '10:25 AM',
    },
    {
      id: 3,
      sender: 'them',
      text: "No problem! I'll create a room.",
      time: '10:26 AM',
    },
    {
      id: 4,
      sender: 'me',
      text: "Sounds good! I'll join in 5 minutes.",
      time: '10:27 AM',
    },
  ])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim()) return

    const newMessage = {
      id: messages.length + 1,
      sender: 'me',
      text: message,
      time: new Date().toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      }),
    }
    setMessages([...messages, newMessage])
    setMessage('')
  }

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Chat Panel */}
      <div className="absolute inset-y-0 right-0 w-full sm:w-96 bg-card border-l border-border shadow-2xl animate-in slide-in-from-right duration-300 flex flex-col">
        {/* Chat Header */}
        <div className="flex items-center justify-between p-3 sm:p-4 border-b border-border bg-muted/20">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="relative">
              <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-primary flex items-center justify-center text-white text-sm font-semibold">
                {friend.avatar}
              </div>
              <div
                className={`absolute bottom-0 right-0 h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full border-2 border-card ${friend.status === 'online' ? 'bg-chart-3' : friend.status === 'ingame' ? 'bg-primary' : 'bg-muted-foreground'}`}
              />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-foreground">
                {friend.username}
              </h2>
              <p className="text-[10px] sm:text-xs text-muted-foreground">
                {friend.lastSeen}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <XIcon className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-2.5 sm:space-y-3">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} {...msg} />
          ))}
        </div>

        {/* Message Input */}
        <form
          onSubmit={handleSendMessage}
          className="p-3 sm:p-4 border-t border-border bg-muted/20"
        >
          <div className="flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 rounded-lg border border-border bg-background px-3 sm:px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors"
            />
            <button
              type="submit"
              disabled={!message.trim()}
              className="p-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
