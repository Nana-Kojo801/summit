import StatsSection from "./stats-section"
import PerformanceSection from "./performance-section"

const StatsTab = () => {
  return (
    <div>
      <StatsSection />

      {/* Performance by Operation */}
      <PerformanceSection />
    </div>
  )
}

export default StatsTab
