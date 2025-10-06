import { Trophy, Flame, Target, Zap, Brain, Award } from 'lucide-react'
import AchievementCard from './achievements-card'

const AchievementsTab = () => {
  return (
    <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
      <AchievementCard
        icon={Trophy}
        title="First Victory"
        description="Win your first match"
        unlocked={true}
        date="2 weeks ago"
      />
      <AchievementCard
        icon={Flame}
        title="Hot Streak"
        description="Win 10 games in a row"
        unlocked={true}
        date="1 week ago"
      />
      <AchievementCard
        icon={Target}
        title="Perfect Score"
        description="Get 100% accuracy"
        unlocked={true}
        date="3 days ago"
      />
      <AchievementCard
        icon={Zap}
        title="Speed Demon"
        description="Complete match under 60s"
        unlocked={true}
        date="Yesterday"
      />
      <AchievementCard
        icon={Brain}
        title="Mental Master"
        description="Reach 2000 ELO"
        unlocked={false}
        progress={92}
      />
      <AchievementCard
        icon={Award}
        title="Champion"
        description="Win 100 matches"
        unlocked={false}
        progress={65}
      />
    </div>
  )
}

export default AchievementsTab
