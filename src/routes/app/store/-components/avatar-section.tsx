import { Check, UsersIcon } from 'lucide-react'
import { avatarPacks } from '../-mock-data'

function AvatarPackCard({ name, count, price, preview, owned }: any) {
  return (
    <div className="bg-card border border-border rounded-lg lg:rounded-xl p-4 hover:border-primary/30 transition-colors">
      <div className="flex items-center justify-center h-20 mb-4 text-4xl sm:text-5xl">
        {preview}
      </div>
      {owned && (
        <div className="mb-2 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-chart-3/10 text-chart-3 rounded-md text-[10px] sm:text-xs font-bold flex items-center justify-center gap-1">
          <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
          <span>Owned</span>
        </div>
      )}
      <h3 className="font-semibold text-xs sm:text-sm text-foreground mb-0.5 sm:mb-1 text-center">
        {name}
      </h3>
      <p className="text-[10px] sm:text-xs text-muted-foreground text-center mb-2.5 sm:mb-3">
        {count} avatars
      </p>
      <div className="flex flex-col gap-1.5 sm:gap-2">
        <span className="text-base sm:text-lg font-bold text-primary text-center">
          ${price}
        </span>
        <button
          className={`w-full px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${owned ? 'bg-muted text-foreground' : 'bg-primary text-primary-foreground hover:bg-primary/90'}`}
        >
          {owned ? 'View Pack' : 'Purchase'}
        </button>
      </div>
    </div>
  )
}

const AvatarSection = () => {
  return (
    <div className="mb-6 sm:mb-8">
      <div className="flex items-center gap-2 sm:gap-2.5 mb-3 sm:mb-4">
        <div className="p-1.5 sm:p-2 rounded-lg bg-primary/10">
          <UsersIcon className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
        </div>
        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-foreground">
          Avatar Packs
        </h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3 lg:gap-4">
        {avatarPacks.map((pack) => (
          <AvatarPackCard key={pack.id} {...pack} />
        ))}
      </div>
    </div>
  )
}

export default AvatarSection
