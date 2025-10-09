import { Settings } from 'lucide-react'
import { OperationCard } from './operation-card'
import { Plus, Minus, X as MultiplyIcon, Divide } from 'lucide-react'
import { usePracticeStore } from '../-practice-provider'
import { useWatch } from 'react-hook-form'

export function OperationsPanel() {
  const {
    practiceSettingsForm: { setValue, control },
  } = usePracticeStore()
  const operations = useWatch({
    control,
    name: 'selectedOperations',
  })

  const toggleOperation = (operation: (typeof operations)[0]) => {
    if (operations.includes(operation)) {
      setValue(
        'selectedOperations',
        operations.filter((op: string) => op !== operation),
      )
    } else {
      setValue('selectedOperations', [...operations, operation])
    }
  }

  return (
    <div className="bg-card border border-border rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Settings className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-bold text-foreground">
            Choose Operations
          </h2>
        </div>
        <p className="text-xs text-muted-foreground">
          {operations.length} selected
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <OperationCard
          icon={<Plus className="h-6 w-6" />}
          label="Addition"
          isSelected={operations.includes('+')}
          onClick={() => toggleOperation('+')}
        />
        <OperationCard
          icon={<Minus className="h-6 w-6" />}
          label="Subtraction"
          isSelected={operations.includes('-')}
          onClick={() => toggleOperation('-')}
        />
        <OperationCard
          icon={<MultiplyIcon className="h-6 w-6" />}
          label="Multiplication"
          isSelected={operations.includes('x')}
          onClick={() => toggleOperation('x')}
        />
        <OperationCard
          icon={<Divide className="h-6 w-6" />}
          label="Division"
          isSelected={operations.includes('/')}
          onClick={() => toggleOperation('/')}
        />
      </div>
    </div>
  )
}
