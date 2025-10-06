import { Clock, Calendar, Flame } from 'lucide-react'

interface StatsGridProps {
  items: Array<{
    value: string
    label: string
    highlight?: string
  }>
}

export function StatsGrid({ items }: StatsGridProps) {
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
      {items.map((item, index) => (
        <div
          key={index}
          className={`rounded-xl sm:rounded-2xl bg-card border border-border p-4 sm:p-5 lg:p-6 text-center hover:border-${
            item.highlight || 'accent'
          }/30 transition-colors`}
        >
          <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-1">{item.value}</div>
          <div className="text-xs sm:text-sm text-muted-foreground">{item.label}</div>
        </div>
      ))}
    </div>
  )
}