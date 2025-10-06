import { Palette } from 'lucide-react'
import ToggleSetting from './toggle-setting'

const AppearanceSection = () => {
  return (
    <div className="bg-card border border-border rounded-lg lg:rounded-2xl p-5 sm:p-4 lg:p-6">
      <div className="flex items-center gap-3 mb-5 lg:mb-6">
        <div className="p-2 rounded-lg bg-chart-5/10">
          <Palette className="h-5 w-5 text-chart-5" />
        </div>
        <h2 className="text-base sm:text-lg font-bold text-foreground">
          Appearance
        </h2>
      </div>
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Theme</label>
          <div className="grid grid-cols-3 gap-3">
            <button className="p-3 rounded-lg border border-primary bg-primary/10 text-primary text-sm font-semibold transition-colors">
              Light
            </button>
            <button className="p-3 rounded-lg border border-border bg-background text-foreground text-sm font-semibold hover:border-primary hover:bg-primary/5 transition-colors">
              Dark
            </button>
            <button className="p-3 rounded-lg border border-border bg-background text-foreground text-sm font-semibold hover:border-primary hover:bg-primary/5 transition-colors">
              Auto
            </button>
          </div>
        </div>
        <ToggleSetting
          label="Reduced Motion"
          description="Minimize animations and transitions"
        />
        <ToggleSetting
          label="Compact Mode"
          description="Reduce spacing for more content"
        />
      </div>
    </div>
  )
}

export default AppearanceSection
