import { Check, Sparkles } from 'lucide-react'
import { effectPacks } from '../-mock-data'

function EffectPackCard({ name, items, price, owned }: any) {
  return (
    <div className="bg-card border border-border rounded-lg lg:rounded-xl p-4 hover:border-primary/30 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
        {owned && (
          <div className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-chart-3/10 text-chart-3 rounded-md text-[10px] sm:text-xs font-bold flex items-center gap-1">
            <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
            <span className="hidden sm:inline">Owned</span>
          </div>
        )}
      </div>
      <h3 className="font-semibold text-sm sm:text-base text-foreground mb-1.5 sm:mb-2">
        {name}
      </h3>
      <ul className="space-y-0.5 sm:space-y-1 mb-3 sm:mb-4">
        {items.map((item: string, index: number) => (
          <li
            key={index}
            className="text-[10px] sm:text-xs text-muted-foreground flex items-center gap-1.5"
          >
            <span className="h-1 w-1 rounded-full bg-muted-foreground flex-shrink-0" />
            {item}
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between">
        <span className="text-base sm:text-lg font-bold text-primary">
          ${price}
        </span>
        <button
          className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${owned ? 'bg-muted text-foreground' : 'bg-primary text-primary-foreground hover:bg-primary/90'}`}
        >
          {owned ? 'View' : 'Purchase'}
        </button>
      </div>
    </div>
  )
}

const EffectsSection = () => {
  return (
    <div className="mb-6 sm:mb-8">
      <div className="flex items-center gap-2 sm:gap-2.5 mb-3 sm:mb-4">
        <div className="p-1.5 sm:p-2 rounded-lg bg-accent/10">
          <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
        </div>
        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-foreground">
          Effects & Animations
        </h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3 lg:gap-4">
        {effectPacks.map((pack) => (
          <EffectPackCard key={pack.id} {...pack} />
        ))}
      </div>
    </div>
  )
}

export default EffectsSection
