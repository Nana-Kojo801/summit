import { Trophy } from 'lucide-react'
import { achievements } from '../mock-data'
import AchievementCard from './achievement-card'

const UnlockedAchievements = () => {
  return (
    <div className="mb-5 sm:mb-6">
      <h3 className="text-base sm:text-lg font-bold text-foreground mb-3 sm:mb-4 flex items-center gap-2">
        <Trophy className="h-4 w-4 sm:h-5 sm:w-5 text-chart-4" />
        Unlocked Achievements
      </h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3 lg:gap-4">
        {achievements
          .filter((a) => a.unlocked)
          .map((achievement) => (
            <AchievementCard key={achievement.id} {...achievement} />
          ))}
      </div>
    </div>
  )
}

export default UnlockedAchievements
