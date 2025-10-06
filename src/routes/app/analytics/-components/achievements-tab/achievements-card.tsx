import { Calendar } from 'lucide-react'

export default function AchievementCard({
  icon: Icon,
  title,
  description,
  unlocked,
  date,
  progress,
}: any) {
  return (
    <div
      className={`bg-card border rounded-lg lg:rounded-2xl p-4 sm:p-5 lg:p-6 transition-colors ${unlocked ? 'border-chart-4 bg-chart-4/5' : 'border-border'}`}
    >
      <div className="flex items-start gap-3 sm:gap-4">
        <div
          className={`p-2.5 lg:p-3 rounded-lg lg:rounded-xl ${unlocked ? 'bg-chart-4 text-white' : 'bg-muted text-muted-foreground'}`}
        >
          <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-sm sm:text-base text-foreground mb-0.5 sm:mb-1">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground mb-2.5 sm:mb-3">
            {description}
          </p>
          {unlocked ? (
            <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-chart-4">
              <Calendar className="h-3 w-3" />
              <span>Unlocked {date}</span>
            </div>
          ) : (
            <div className="space-y-1.5 sm:space-y-2">
              <div className="flex items-center justify-between text-[10px] sm:text-xs">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-semibold text-foreground">
                  {progress}%
                </span>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
