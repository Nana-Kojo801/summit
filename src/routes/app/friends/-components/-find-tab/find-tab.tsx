import { Search } from 'lucide-react'
import { suggestions } from '../../-mock-data'
import SuggestionCard from './suggestion-card'

const FindTab = () => {
  return (
    <div>
      <div className="mb-5 sm:mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by username..."
            className="w-full pl-9 pr-3 py-2.5 sm:py-3 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors"
          />
        </div>
      </div>
      <div className="mb-5 sm:mb-6">
        <h3 className="text-base sm:text-lg font-bold text-foreground mb-3 sm:mb-4">
          Suggested Friends
        </h3>
        <div className="space-y-2.5 sm:space-y-3">
          {suggestions.map((user) => (
            <SuggestionCard key={user.id} {...user} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default FindTab
