import MetricCard from './metric-card'
import { Clock, Flame, Target, Trophy } from 'lucide-react'

const Stats = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 lg:gap-4 mb-5 sm:mb-6">
      <MetricCard
        icon={Trophy}
        label="Total Games"
        value="287"
        change="+12%"
        color="chart-4"
      />
      <MetricCard
        icon={Target}
        label="Avg Accuracy"
        value="86%"
        change="+5%"
        color="chart-3"
      />
      <MetricCard
        icon={Clock}
        label="Avg Time"
        value="45s"
        change="-8%"
        color="chart-2"
        isTimeMetric
      />
      <MetricCard
        icon={Flame}
        label="Best Streak"
        value="15"
        change="+3"
        color="destructive"
      />
    </div>
  )
}

export default Stats
