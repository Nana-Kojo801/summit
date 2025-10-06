export default function MetricCard({
    icon: Icon,
    label,
    value,
    change,
    color,
    isTimeMetric = false,
  }: any) {
    const isPositive = isTimeMetric
      ? change.startsWith('-')
      : change.startsWith('+')
    return (
      <div className="bg-card border border-border rounded-lg lg:rounded-xl p-3 sm:p-4">
        <div className="flex items-center gap-2 mb-2">
          <div className={`p-1.5 rounded bg-${color}/10`}>
            <Icon className={`h-4 w-4 text-${color}`} />
          </div>
          <span className="text-xs text-muted-foreground truncate">
            {label}
          </span>
        </div>
        <div className="flex items-end justify-between">
          <span className="text-xl sm:text-2xl font-bold text-foreground">
            {value}
          </span>
          <span
            className={`text-[10px] sm:text-xs font-semibold ${isPositive ? 'text-chart-3' : 'text-destructive'}`}
          >
            {change}
          </span>
        </div>
      </div>
    )
  }