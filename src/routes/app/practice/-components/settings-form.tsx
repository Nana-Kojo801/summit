import { Target } from 'lucide-react'
import { OperationsPanel } from './operations-panel'
import { PresetsPanel } from './presets-panel'
import { CustomSettingsPanel } from './custom-settings-panel'
import { Suspense } from 'react'
import { PresetsPanelSkeleton } from './presets-panel-skeleton'

export function SettingsForm() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 lg:mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Target className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">
            Practice Mode
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Sharpen your skills with customizable practice sessions. No pressure,
          no ELO impact.
        </p>
      </div>

      <div className="gap-6">
        {/* Configuration Panel */}
        <div className="space-y-6">
          <Suspense fallback={<PresetsPanelSkeleton />}>
            <PresetsPanel />
          </Suspense>
          <OperationsPanel />
          <CustomSettingsPanel />
        </div>
      </div>
    </div>
  )
}
