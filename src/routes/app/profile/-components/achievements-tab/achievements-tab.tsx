import LockedAchievements from './locked-achievements'
import StatsSection from './stats-section'
import UnlockedAchievements from './unlocked-achievements'

const AchievementsTab = () => {
  return (
    <div>
      <StatsSection />

      {/* Unlocked Achievements */}
      <UnlockedAchievements />

      {/* Locked Achievements */}
      <LockedAchievements />
    </div>
  )
}

export default AchievementsTab
