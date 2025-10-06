import { Settings } from 'lucide-react'
import { OperationCard } from '../cards/operation-card'
import { usePractice } from '../practice-store'
import { Plus, Minus, X as MultiplyIcon, Divide, Zap } from 'lucide-react'

export function OperationsPanel() {
  const { selectedOperation, setSelectedOperation } = usePractice()

  return (
    <div className="bg-card border border-border rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <Settings className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-bold text-foreground">Choose Operation</h2>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <OperationCard 
          operation="addition" 
          icon={<Plus className="h-6 w-6" />} 
          label="Addition" 
          isSelected={selectedOperation === 'addition'} 
          onClick={() => setSelectedOperation('addition')} 
        />
        <OperationCard 
          operation="subtraction" 
          icon={<Minus className="h-6 w-6" />} 
          label="Subtraction" 
          isSelected={selectedOperation === 'subtraction'} 
          onClick={() => setSelectedOperation('subtraction')} 
        />
        <OperationCard 
          operation="multiplication" 
          icon={<MultiplyIcon className="h-6 w-6" />} 
          label="Multiplication" 
          isSelected={selectedOperation === 'multiplication'} 
          onClick={() => setSelectedOperation('multiplication')} 
        />
        <OperationCard 
          operation="division" 
          icon={<Divide className="h-6 w-6" />} 
          label="Division" 
          isSelected={selectedOperation === 'division'} 
          onClick={() => setSelectedOperation('division')} 
        />
        <OperationCard 
          operation="mixed" 
          icon={<Zap className="h-6 w-6" />} 
          label="Mixed" 
          isSelected={selectedOperation === 'mixed'} 
          onClick={() => setSelectedOperation('mixed')} 
          className="sm:col-span-2" 
        />
      </div>
    </div>
  )
}