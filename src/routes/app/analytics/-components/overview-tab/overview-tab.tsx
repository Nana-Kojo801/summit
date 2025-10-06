import TrendSection from './trend-section'
import WeeklyActivity from './weekly-activity'

const OverviewTab = () => {
  return (
    <div className="space-y-5 sm:space-y-6">
      <WeeklyActivity />

      <TrendSection />
    </div>
  )
}

export default OverviewTab
