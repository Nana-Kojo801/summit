import { ChevronRight } from 'lucide-react'

export default function ActionItem({
  label,
  value,
}: {
  label: string
  value?: string
}) {
  return (
    <button className="flex items-center justify-between w-full p-3 rounded-lg hover:bg-muted transition-colors group">
      <div className="text-left">
        <div className="text-sm font-medium text-foreground">{label}</div>
      </div>
      {value ? (
        <div className="text-xs text-muted-foreground">{value}</div>
      ) : (
        <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
      )}
    </button>
  )
}
