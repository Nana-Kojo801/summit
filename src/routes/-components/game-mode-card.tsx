export default function GameModeCard({
  icon,
  title,
  description,
  features,
  color,
}: {
  icon: React.ReactNode
  title: string
  description: string
  features: string[]
  color: 'primary' | 'accent'
}) {
  const colorClasses =
    color === 'primary'
      ? 'from-primary to-primary/70 border-primary/20 hover:border-primary/40'
      : 'from-accent to-accent/70 border-accent/20 hover:border-accent/40'

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border-2 ${colorClasses} bg-card p-8 transition-all hover:shadow-2xl`}
    >
      <div
        className={`inline-flex items-center justify-center rounded-2xl bg-gradient-to-br ${colorClasses} p-4 text-white mb-6`}
      >
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed mb-6">
        {description}
      </p>
      <ul className="space-y-2">
        {features.map((feature, idx) => (
          <li
            key={idx}
            className="flex items-center gap-2 text-sm text-foreground"
          >
            <div
              className={`h-1.5 w-1.5 rounded-full bg-gradient-to-br ${colorClasses}`}
            />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  )
}
