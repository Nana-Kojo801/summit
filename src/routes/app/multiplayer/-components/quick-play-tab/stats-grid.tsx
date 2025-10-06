import { Trophy, Swords, Flame, Users } from 'lucide-react'

const StatsGrid = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-card border border-border rounded-xl p-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-1.5 rounded-lg bg-chart-4/10">
            <Trophy className="h-4 w-4 text-chart-4" />
          </div>
          <span className="text-xs text-muted-foreground">ELO Rating</span>
        </div>
        <span className="text-2xl font-bold text-foreground">1,845</span>
      </div>
      <div className="bg-card border border-border rounded-xl p-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-1.5 rounded-lg bg-chart-5/10">
            <Swords className="h-4 w-4 text-chart-5" />
          </div>
          <span className="text-xs text-muted-foreground">Matches</span>
        </div>
        <span className="text-2xl font-bold text-foreground">156</span>
      </div>
      <div className="bg-card border border-border rounded-xl p-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-1.5 rounded-lg bg-destructive/10">
            <Flame className="h-4 w-4 text-destructive" />
          </div>
          <span className="text-xs text-muted-foreground">Win Rate</span>
        </div>
        <span className="text-2xl font-bold text-chart-3">68%</span>
      </div>
      <div className="bg-card border border-border rounded-xl p-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-1.5 rounded-lg bg-chart-3/10">
            <Users className="h-4 w-4 text-chart-3" />
          </div>
          <span className="text-xs text-muted-foreground">Online</span>
        </div>
        <span className="text-2xl font-bold text-foreground">1,234</span>
      </div>
    </div>
  )
}

export default StatsGrid
