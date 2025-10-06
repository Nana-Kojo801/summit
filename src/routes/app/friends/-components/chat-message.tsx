
export default function ChatMessage({ sender, text, time }: any) {
  const isMe = sender === 'me'

  return (
    <div className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[75%] ${isMe ? 'order-2' : 'order-1'}`}>
        <div
          className={`rounded-2xl px-4 py-2 ${isMe ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'}`}
        >
          <p className="text-sm">{text}</p>
        </div>
        <p
          className={`text-xs text-muted-foreground mt-1 ${isMe ? 'text-right' : 'text-left'}`}
        >
          {time}
        </p>
      </div>
    </div>
  )
}