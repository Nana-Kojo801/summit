import { TrendingUp } from 'lucide-react'
import { DifficultyCard } from '../cards/difficulty-card'
import { usePractice } from '../practice-store'

export function DifficultyPanel() {
  const { selectedDifficulty, setSelectedDifficulty } = usePractice()

  return (
    <div className="bg-card border border-border rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <TrendingUp className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-bold text-foreground">Difficulty Level</h2>
      </div>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <DifficultyCard 
          difficulty="easy" 
          label="Easy" 
          description="1-20" 
          isSelected={selectedDifficulty === 'easy'} 
          onClick={() => setSelectedDifficulty('easy')} 
          color="from-chart-3 to-chart-3/70" 
        />
        <DifficultyCard 
          difficulty="medium" 
          label="Medium" 
          description="1-100" 
          isSelected={selectedDifficulty === 'medium'} 
          onClick={() => setSelectedDifficulty('medium')} 
          color="from-chart-4 to-chart-4/70" 
        />
        <DifficultyCard 
          difficulty="hard" 
          label="Hard" 
          description="1-500" 
          isSelected={selectedDifficulty === 'hard'} 
          onClick={() => setSelectedDifficulty('hard')} 
          color="from-destructive to-destructive/70" 
        />
        <DifficultyCard 
          difficulty="expert" 
          label="Expert" 
          description="1-1000" 
          isSelected={selectedDifficulty === 'expert'} 
          onClick={() => setSelectedDifficulty('expert')} 
          color="from-primary to-primary/70" 
        />
      </div>
    </div>
  )
}