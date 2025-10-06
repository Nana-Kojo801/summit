interface StatRowProps {
  label: string
  value: string | number
  trend?: string
}

export function StatRow({ label, value, trend }: StatRowProps) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-border last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-foreground">{value}</span>
        {trend && <span className="text-xs font-medium text-chart-3">{trend}</span>}
      </div>
    </div>
  )
}