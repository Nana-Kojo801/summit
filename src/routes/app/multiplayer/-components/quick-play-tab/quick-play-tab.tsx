import MatchMakingCard from "./match-making-card"
import StatsGrid from "./stats-grid"

const QuickPlayTab = () => {
  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Stats Grid */}
      <StatsGrid />

      {/* Main Matchmaking Card */}
      <MatchMakingCard />
    </div>
  )
}

export default QuickPlayTab
