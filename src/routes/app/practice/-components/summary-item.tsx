interface SummaryItemProps {
  icon: React.ReactNode
  label: string
  value: string
}

export function SummaryItem({ icon, label, value }: SummaryItemProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        {icon}
        {label}
      </div>
      <div className="text-sm font-semibold text-foreground">{value}</div>
    </div>
  )
}