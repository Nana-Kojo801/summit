import { Link } from '@tanstack/react-router'

export default function NavItem({
  to,
  icon,
  label,
  badge,
  onClick,
}: {
  to: string
  icon: React.ReactNode
  label: string
  badge?: string
  onClick?: () => void
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors group"
      activeProps={{
        className:
          'bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary',
      }}
    >
      <div className="flex-shrink-0">{icon}</div>
      <span className="flex-1 text-sm font-medium">{label}</span>
      {badge && (
        <span className="px-2 py-0.5 text-xs font-semibold bg-accent text-white rounded">
          {badge}
        </span>
      )}
    </Link>
  )
}
