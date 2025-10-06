import { Link } from '@tanstack/react-router'
import { Target, Calendar, Zap, ChevronRight } from 'lucide-react'

const QuickActions = () => {
  return (
    <div className="grid sm:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
      <QuickActionCard
        icon={<Target className="h-6 w-6 sm:h-7 sm:w-7" />}
        title="Practice Mode"
        description="Train at your own pace"
        color="primary"
        to="/app/practice"
      />
      <QuickActionCard
        icon={<Calendar className="h-6 w-6 sm:h-7 sm:w-7" />}
        title="Daily Challenge"
        description="Complete today's puzzle"
        color="accent"
        to="/app/daily"
        badge="NEW"
      />
      <QuickActionCard
        icon={<Zap className="h-6 w-6 sm:h-7 sm:w-7" />}
        title="Multiplayer"
        description="Challenge other players"
        color="chart-5"
        to="/app/multiplayer"
      />
    </div>
  )
}

export default QuickActions

function QuickActionCard({ icon, title, description, color, to, badge }: any) {
  return (
    <Link
      to={to}
      className="group relative bg-card border border-border rounded-lg lg:rounded-xl p-4 sm:p-5 hover:border-primary/30 transition-all overflow-hidden"
    >
      {badge && (
        <span className="absolute top-3 right-3 px-2 py-0.5 text-xs font-bold bg-accent text-white rounded">
          {badge}
        </span>
      )}
      <div
        className={`inline-flex p-2.5 rounded-lg bg-${color}/10 text-${color} mb-3 group-hover:scale-105 transition-transform`}
      >
        {icon}
      </div>
      <h3 className="text-base lg:text-lg font-bold text-foreground mb-1">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground mb-3">{description}</p>
      <div className="flex items-center gap-1.5 text-sm font-semibold text-primary">
        Start Now
        <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
      </div>
    </Link>
  )
}
