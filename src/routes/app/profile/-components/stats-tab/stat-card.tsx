export default function StatCard({ icon: Icon, label, value, subtext, color }: any) {
  return (
    <div className="bg-card border border-border rounded-lg lg:rounded-xl p-4 hover:border-primary/30 transition-colors">
      <div className="flex items-center gap-2.5 mb-3">
        <div className={`p-2 rounded-lg bg-${color}/10`}>
          <Icon className={`h-4 w-4 sm:h-5 sm:w-5 text-${color}`} />
        </div>
        <span className="text-xs sm:text-sm text-muted-foreground">
          {label}
        </span>
      </div>
      <div className="text-2xl font-bold text-foreground mb-1">{value}</div>
      <div className="text-[10px] sm:text-xs text-muted-foreground">
        {subtext}
      </div>
    </div>
  )
}