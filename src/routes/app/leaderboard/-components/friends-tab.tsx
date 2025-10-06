import { Users } from 'lucide-react'

const FriendsTab = () => {
  return (
    <div className="text-center py-12 sm:py-16">
      <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-muted border border-border mb-3 sm:mb-4">
        <Users className="h-7 w-7 sm:h-8 sm:w-8 text-muted-foreground" />
      </div>
      <h3 className="text-base sm:text-lg font-semibold text-foreground mb-1.5 sm:mb-2">
        No Friends Added Yet
      </h3>
      <p className="text-xs sm:text-sm text-muted-foreground mb-5 sm:mb-6 max-w-sm mx-auto px-4">
        Add friends to compete with them and see how you rank against each other
      </p>
      <button className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
        Find Friends
      </button>
    </div>
  )
}

export default FriendsTab
