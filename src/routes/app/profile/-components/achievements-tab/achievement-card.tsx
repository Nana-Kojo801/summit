import { Award, Lock } from 'lucide-react'

export default function AchievementCard({
  name,
  description,
  icon: Icon,
  color,
  unlocked,
  unlockedDate,
  progress,
  requirement,
}: any) {
  const progressPercent = unlocked ? 100 : (progress / requirement) * 100

  return (
    <div
      className={`bg-card border rounded-lg lg:rounded-xl p-5 sm:p-4 transition-colors ${unlocked ? 'border-border hover:border-primary/30' : 'border-border/50 opacity-60'}`}
    >
      <div className="flex items-start gap-3 sm:gap-3 mb-4 sm:mb-3">
        <div
          className={`p-2.5 rounded-lg ${unlocked ? `bg-${color}/10` : 'bg-muted'} flex-shrink-0`}
        >
          {unlocked ? (
            <Icon className={`h-5 w-5 text-${color}`} />
          ) : (
            <Lock className="h-5 w-5 text-muted-foreground" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-sm sm:text-sm text-foreground mb-1">
            {name}
          </h4>
          <p className="text-xs sm:text-xs text-muted-foreground line-clamp-2">
            {description}
          </p>
        </div>
      </div>

      {unlocked ? (
        <div className="flex items-center gap-2 mt-4 sm:mt-3 pt-4 sm:pt-3 border-t border-border">
          <Award className="h-3.5 w-3.5 text-chart-4" />
          <span className="text-xs text-muted-foreground">
            Unlocked {unlockedDate}
          </span>
        </div>
      ) : (
        <div className="mt-4 sm:mt-3 pt-4 sm:pt-3 border-t border-border/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Progress</span>
            <span className="text-xs font-semibold text-foreground">
              {progress}/{requirement}
            </span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
