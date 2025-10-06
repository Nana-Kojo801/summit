import { Search } from 'lucide-react'
import { friends } from '../../-mock-data'
import { useState } from 'react'
import FriendCard from './friend-card'

const FriendsTab = ({ openChat }: { openChat: (friend: any) => void }) => {
  const [searchQuery, setSearchQuery] = useState('')
  return (
    <div>
      <div className="relative mb-3 sm:mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search friends..."
          className="w-full pl-9 pr-3 py-2.5 sm:py-3 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors"
        />
      </div>
      <div className="space-y-2.5 sm:space-y-3">
        {friends.map((friend) => (
          <FriendCard
            key={friend.id}
            {...friend}
            onMessage={() => openChat(friend)}
          />
        ))}
      </div>
    </div>
  )
}

export default FriendsTab
