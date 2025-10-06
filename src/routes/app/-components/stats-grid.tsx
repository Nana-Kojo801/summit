import { Trophy, Flame, Target, TrendingUp } from 'lucide-react'

export const StatsGrid = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
      <StatCard
        icon={<Trophy className="h-4 w-4 sm:h-5 sm:w-5" />}
        label="ELO Rating"
        value="1,845"
        change="+45"
        trend="up"
        color="chart-4"
      />
      <StatCard
        icon={<Flame className="h-4 w-4 sm:h-5 sm:w-5" />}
        label="Daily Streak"
        value="12"
        subtitle="days"
        color="destructive"
      />
      <StatCard
        icon={<Target className="h-4 w-4 sm:h-5 sm:w-5" />}
        label="Accuracy"
        value="94%"
        change="+2%"
        trend="up"
        color="chart-3"
      />
      <StatCard
        icon={<TrendingUp className="h-4 w-4 sm:h-5 sm:w-5" />}
        label="Games Won"
        value="156"
        change="+8"
        trend="up"
        color="primary"
      />
    </div>
  )
}

export default StatsGrid

function StatCard({ icon, label, value, subtitle, change, trend, color }: any) {
  return (
    <div className="bg-card border border-border rounded-lg lg:rounded-xl p-3 sm:p-4 hover:border-primary/30 transition-colors">
      <div
        className={`inline-flex p-2 rounded-md bg-${color}/10 text-${color} mb-2.5`}
      >
        {icon}
      </div>
      <div className="text-2xl sm:text-3xl font-bold text-foreground mb-1">
        {value}
        {subtitle && (
          <span className="text-sm text-muted-foreground ml-1">{subtitle}</span>
        )}
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        {change && (
          <span
            className={`text-xs font-semibold ${trend === 'up' ? 'text-chart-3' : 'text-destructive'}`}
          >
            {change}
          </span>
        )}
      </div>
    </div>
  )
}
