import { Check } from 'lucide-react'
import { type Operation } from '../practice-store'

interface OperationCardProps {
  icon: React.ReactNode
  label: string
  operation: Operation
  isSelected: boolean
  onClick: () => void
  className?: string
}

export function OperationCard({ icon, label, isSelected, onClick, className = '' }: OperationCardProps) {
  return (
    <button 
      onClick={onClick} 
      className={`relative p-4 rounded-xl border-2 transition-all ${
        isSelected 
          ? 'border-primary bg-primary/10 shadow-lg shadow-primary/10' 
          : 'border-border bg-card hover:border-primary/50 hover:bg-muted'
      } ${className}`}
    >
      {isSelected && (
        <div className="absolute top-2 right-2 h-5 w-5 rounded-full bg-primary flex items-center justify-center">
          <Check className="h-3 w-3 text-white" />
        </div>
      )}
      <div className={`inline-flex p-2 rounded-lg mb-2 ${
        isSelected ? 'bg-primary text-white' : 'bg-muted text-foreground'
      }`}>
        {icon}
      </div>
      <div className="text-sm font-semibold text-foreground">{label}</div>
    </button>
  )
}