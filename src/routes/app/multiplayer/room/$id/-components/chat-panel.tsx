import { MessageCircle, X, Send } from 'lucide-react'
import { useState } from 'react'

function ChatMessage({
  username,
  content,
  isSystem,
  timestamp,
}: {
  username: string
  content: string
  isSystem: boolean
  timestamp: Date
}) {
  const time = timestamp.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })

  if (isSystem) {
    return (
      <div className="text-center">
        <span className="text-[10px] sm:text-xs text-muted-foreground italic">
          {content}
        </span>
      </div>
    )
  }

  const isCurrentUser = username === 'You'

  return (
    <div className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[80%] ${isCurrentUser ? 'items-end' : 'items-start'} flex flex-col gap-0.5 sm:gap-1`}
      >
        <div className="flex items-center gap-1.5 sm:gap-2">
          {!isCurrentUser && (
            <span className="text-[10px] sm:text-xs font-semibold text-foreground">
              {username}
            </span>
          )}
          <span className="text-[10px] sm:text-xs text-muted-foreground">
            {time}
          </span>
        </div>
        <div
          className={`rounded-xl sm:rounded-2xl px-3 sm:px-4 py-1.5 sm:py-2 ${
            isCurrentUser
              ? 'bg-primary text-primary-foreground rounded-br-sm'
              : 'bg-muted text-foreground rounded-bl-sm'
          }`}
        >
          <p className="text-xs sm:text-sm break-words">{content}</p>
        </div>
      </div>
    </div>
  )
}

const ChatPanel = ({
  setIsChatOpen,
}: {
  setIsChatOpen: React.Dispatch<React.SetStateAction<boolean>>
}) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      username: 'System',
      content: 'Welcome to the room!',
      isSystem: true,
      timestamp: new Date(),
    },
    {
      id: 2,
      username: 'You',
      content: 'Hey! Ready to play?',
      isSystem: false,
      timestamp: new Date(),
    },
  ])
  const [message, setMessage] = useState('')

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim()) return

    const newMessage = {
      id: messages.length + 1,
      username: 'You',
      content: message,
      isSystem: false,
      timestamp: new Date(),
    }

    setMessages([...messages, newMessage])
    setMessage('')
  }

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={() => setIsChatOpen(false)}
      />

      {/* Chat Panel */}
      <div className="absolute inset-y-0 right-0 w-full sm:w-96 bg-card border-l border-border shadow-2xl animate-in slide-in-from-right duration-300 flex flex-col">
        {/* Chat Header */}
        <div className="flex items-center justify-between p-3 sm:p-4 border-b border-border bg-muted/30">
          <div className="flex items-center gap-2 sm:gap-3">
            <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
            <h2 className="text-sm sm:text-base font-bold text-foreground">
              Room Chat
            </h2>
          </div>
          <button
            onClick={() => setIsChatOpen(false)}
            className="p-1.5 sm:p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <X className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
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
          className="p-3 sm:p-4 border-t border-border bg-muted/30"
        >
          <div className="flex gap-1.5 sm:gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 rounded-lg border border-border bg-background px-3 sm:px-4 py-2 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors"
            />
            <button
              type="submit"
              disabled={!message.trim()}
              className="p-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ChatPanel
