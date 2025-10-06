import { achievements } from '../mock-data'
import AchievementCard from './achievement-card'
import { Lock } from 'lucide-react'

const LockedAchievements = () => {
  return (
    <div>
      <h3 className="text-base sm:text-lg font-bold text-foreground mb-3 sm:mb-4 flex items-center gap-2">
        <Lock className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
        Locked Achievements
      </h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3 lg:gap-4">
        {achievements
          .filter((a) => !a.unlocked)
          .map((achievement) => (
            <AchievementCard key={achievement.id} {...achievement} />
          ))}
      </div>
    </div>
  )
}

export default LockedAchievements
