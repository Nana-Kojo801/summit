import { Trophy, Flame, Target } from 'lucide-react'
import StatCard from './stat-card'

const StatsSection = () => {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3 lg:gap-4">
      <StatCard
        icon={Trophy}
        label="Rank"
        value="#342"
        subtext="Global ranking"
        color="chart-4"
      />
      <StatCard
        icon={Flame}
        label="Current Streak"
        value="5 days"
        subtext="Keep it up!"
        color="destructive"
      />
      <StatCard
        icon={Target}
        label="Best Accuracy"
        value="98%"
        subtext="Personal best"
        color="chart-3"
      />
      <StatCard
        icon={Trophy}
        label="Total Wins"
        value="106"
        subtext="Out of 156 games"
        color="primary"
      />
      <StatCard
        icon={Target}
        label="Avg Accuracy"
        value="86%"
        subtext="Overall average"
        color="chart-2"
      />
      <StatCard
        icon={Flame}
        label="Longest Streak"
        value="15 days"
        subtext="Your record"
        color="chart-5"
      />
    </div>
  )
}

export default StatsSection
