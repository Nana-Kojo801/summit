import { Check, TrendingUp } from 'lucide-react'
import { type Difficulty } from '../practice-store'

interface DifficultyCardProps {
  label: string
  description: string
  difficulty: Difficulty
  isSelected: boolean
  onClick: () => void
  color: string
}

export function DifficultyCard({ label, description, isSelected, onClick, color }: DifficultyCardProps) {
  return (
    <button 
      onClick={onClick} 
      className={`relative p-4 rounded-xl border-2 transition-all ${
        isSelected 
          ? 'border-primary bg-primary/10 shadow-lg shadow-primary/10' 
          : 'border-border bg-card hover:border-primary/50 hover:bg-muted'
      }`}
    >
      {isSelected && (
        <div className="absolute top-2 right-2 h-5 w-5 rounded-full bg-primary flex items-center justify-center">
          <Check className="h-3 w-3 text-white" />
        </div>
      )}
      <div className={`inline-flex p-2 rounded-lg bg-gradient-to-br ${color} text-white mb-2`}>
        <TrendingUp className="h-5 w-5" />
      </div>
      <div className="text-sm font-semibold text-foreground mb-1">{label}</div>
      <div className="text-xs text-muted-foreground">{description}</div>
    </button>
  )
}