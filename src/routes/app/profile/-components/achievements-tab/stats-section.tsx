import { Trophy, Target, Star, Award } from "lucide-react"
import { achievements } from "../mock-data"

const StatsSection = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 lg:gap-4 mb-5 sm:mb-6">
      <div className="bg-card border border-border rounded-lg lg:rounded-xl p-3 sm:p-4">
        <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
          <div className="p-1.5 sm:p-2 rounded-lg bg-chart-3/10">
            <Trophy className="h-4 w-4 sm:h-5 sm:w-5 text-chart-3" />
          </div>
          <span className="text-[10px] sm:text-xs lg:text-sm text-muted-foreground">
            Unlocked
          </span>
        </div>
        <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground">
          {achievements.filter((a) => a.unlocked).length}
        </div>
      </div>
      <div className="bg-card border border-border rounded-lg lg:rounded-xl p-3 sm:p-4">
        <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
          <div className="p-1.5 sm:p-2 rounded-lg bg-primary/10">
            <Award className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
          </div>
          <span className="text-[10px] sm:text-xs lg:text-sm text-muted-foreground">
            Total
          </span>
        </div>
        <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground">
          {achievements.length}
        </div>
      </div>
      <div className="bg-card border border-border rounded-lg lg:rounded-xl p-3 sm:p-4">
        <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
          <div className="p-1.5 sm:p-2 rounded-lg bg-accent/10">
            <Target className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
          </div>
          <span className="text-[10px] sm:text-xs lg:text-sm text-muted-foreground">
            Progress
          </span>
        </div>
        <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground">
          {Math.round(
            (achievements.filter((a) => a.unlocked).length /
              achievements.length) *
              100,
          )}
          %
        </div>
      </div>
      <div className="bg-card border border-border rounded-lg lg:rounded-xl p-3 sm:p-4">
        <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
          <div className="p-1.5 sm:p-2 rounded-lg bg-chart-4/10">
            <Star className="h-4 w-4 sm:h-5 sm:w-5 text-chart-4" />
          </div>
          <span className="text-[10px] sm:text-xs lg:text-sm text-muted-foreground">
            Close
          </span>
        </div>
        <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground">
          {
            achievements.filter(
              (a) => !a.unlocked && a.progress / a.requirement! > 0.5,
            ).length
          }
        </div>
      </div>
    </div>
  )
}

export default StatsSection
