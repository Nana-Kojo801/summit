import { themes } from '../-mock-data'
import { Check, Palette } from 'lucide-react'

function ThemeCard({ name, price, preview, owned }: any) {
  return (
    <div className="bg-card border border-border rounded-lg lg:rounded-xl hover:border-primary/30 transition-colors group">
      <div className="flex items-center gap-3 sm:gap-4 p-4">
        {/* Theme Preview Circle */}
        <div
          className={`h-14 w-14 sm:h-16 sm:w-16 lg:h-20 lg:w-20 rounded-full bg-gradient-to-br ${preview} flex-shrink-0 border-2 border-border`}
        />

        {/* Theme Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1.5 sm:mb-2">
            <h3 className="font-semibold text-sm sm:text-base text-foreground">
              {name}
            </h3>
            {owned && (
              <div className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-chart-3/10 text-chart-3 rounded-md text-[10px] sm:text-xs font-bold flex items-center gap-1 flex-shrink-0">
                <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                <span className="hidden sm:inline">Owned</span>
              </div>
            )}
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-base sm:text-lg font-bold text-primary">
              ${price}
            </span>
            <button
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${owned ? 'bg-muted text-foreground' : 'bg-primary text-primary-foreground hover:bg-primary/90'}`}
            >
              {owned ? 'Equipped' : 'Purchase'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

const ThemesSection = () => {
  return (
    <div className="mb-6 sm:mb-8">
      <div className="flex items-center gap-2 sm:gap-2.5 mb-3 sm:mb-4">
        <div className="p-1.5 sm:p-2 rounded-lg bg-chart-5/10">
          <Palette className="h-4 w-4 sm:h-5 sm:w-5 text-chart-5" />
        </div>
        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-foreground">
          Themes
        </h2>
      </div>
      <div className="space-y-2.5 sm:space-y-3">
        {themes.map((theme) => (
          <ThemeCard key={theme.id} {...theme} />
        ))}
      </div>
    </div>
  )
}

export default ThemesSection
