import { Link } from "@tanstack/react-router"
import { CheckCircle2, Award, Flame, Target, Zap, Lock } from "lucide-react"

function AchievementItem({
  icon,
  title,
  description,
  points,
  unlocked,
  locked,
}: any) {
  return (
    <div
      className={`flex items-start gap-3 p-3 rounded-lg border transition-colors ${unlocked ? 'bg-chart-4/5 border-chart-4/30' : 'bg-muted/30 border-border'}`}
    >
      <div
        className={`p-2 rounded-lg flex-shrink-0 ${locked ? 'bg-muted text-muted-foreground' : 'bg-chart-4/10 text-chart-4'}`}
      >
        {locked ? <Lock className="h-5 w-5" /> : icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-foreground mb-0.5">
          {title}
        </div>
        <div className="text-xs text-muted-foreground">{description}</div>
      </div>
      <div className="flex items-center gap-1 text-sm font-bold text-chart-4 flex-shrink-0">
        {unlocked && <CheckCircle2 className="h-4 w-4" />}
        <span>+{points}</span>
      </div>
    </div>
  )
}

const RecentAchievements = () => {
  return (
    <div className="bg-card border border-border rounded-xl lg:rounded-2xl p-4 sm:p-5 lg:p-6">
      <div className="flex items-center justify-between mb-4 sm:mb-5">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="p-2 rounded-lg bg-chart-4/10">
            <Award className="h-5 w-5 text-chart-4" />
          </div>
          <h2 className="text-lg lg:text-xl font-bold text-foreground">
            Recent Achievements
          </h2>
        </div>
        <Link
          to="/app/profile"
          className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
        >
          View All
        </Link>
      </div>

      <div className="space-y-3">
        <AchievementItem
          icon={<Flame className="h-5 w-5 sm:h-6 sm:w-6" />}
          title="Hot Streak"
          description="Win 5 matches in a row"
          points={100}
          unlocked
        />
        <AchievementItem
          icon={<Target className="h-5 w-5 sm:h-6 sm:w-6" />}
          title="Perfect Aim"
          description="Achieve 100% accuracy in a match"
          points={150}
          unlocked
        />
        <AchievementItem
          icon={<Zap className="h-5 w-5 sm:h-6 sm:w-6" />}
          title="Speed Demon"
          description="Complete 10 problems in under 30 seconds"
          points={200}
          locked
        />
      </div>
    </div>
  )
}

export default RecentAchievements
