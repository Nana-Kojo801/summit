import { TrendingUp, Zap } from 'lucide-react'

const TrendSection = () => {
  return (
    <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
      <div className="bg-card border border-border rounded-lg lg:rounded-2xl p-3 sm:p-4 lg:p-6">
        <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
          <div className="p-1.5 sm:p-2 rounded-lg bg-chart-3/10">
            <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5 text-chart-3" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-foreground">
            Accuracy Trend
          </h3>
        </div>
        <div className="space-y-2.5 sm:space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm text-muted-foreground">
              This Week
            </span>
            <span className="text-base sm:text-lg font-bold text-foreground">
              86%
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm text-muted-foreground">
              Last Week
            </span>
            <span className="text-xs sm:text-sm font-medium text-muted-foreground">
              81%
            </span>
          </div>
          <div className="pt-2.5 sm:pt-3 border-t border-border">
            <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <TrendingUp className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-chart-3" />
              <span className="font-semibold text-chart-3">
                +5% improvement
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg lg:rounded-2xl p-3 sm:p-4 lg:p-6">
        <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
          <div className="p-1.5 sm:p-2 rounded-lg bg-chart-2/10">
            <Zap className="h-4 w-4 sm:h-5 sm:w-5 text-chart-2" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-foreground">
            Speed Trend
          </h3>
        </div>
        <div className="space-y-2.5 sm:space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm text-muted-foreground">
              Avg This Week
            </span>
            <span className="text-base sm:text-lg font-bold text-foreground">
              45s
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm text-muted-foreground">
              Avg Last Week
            </span>
            <span className="text-xs sm:text-sm font-medium text-muted-foreground">
              49s
            </span>
          </div>
          <div className="pt-2.5 sm:pt-3 border-t border-border">
            <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
              <TrendingUp className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-chart-3" />
              <span className="font-semibold text-chart-3">8% faster</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TrendSection
