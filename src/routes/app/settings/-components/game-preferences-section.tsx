import { Globe } from 'lucide-react'
import ToggleSetting from './toggle-setting'

const GamePreferencesSection = () => {
  return (
    <div className="bg-card border border-border rounded-lg lg:rounded-2xl p-5 sm:p-4 lg:p-6">
      <div className="flex items-center gap-3 mb-5 lg:mb-6">
        <div className="p-2 rounded-lg bg-chart-2/10">
          <Globe className="h-5 w-5 text-chart-2" />
        </div>
        <h2 className="text-base sm:text-lg font-bold text-foreground">
          Game Preferences
        </h2>
      </div>
      <div className="space-y-4">
        <ToggleSetting
          label="Sound Effects"
          description="Play sounds during gameplay"
          defaultChecked
        />
        <ToggleSetting
          label="Background Music"
          description="Play background music"
        />
        <ToggleSetting
          label="Haptic Feedback"
          description="Vibrate on interactions (mobile only)"
          defaultChecked
        />
        <ToggleSetting
          label="Auto-submit Answers"
          description="Submit when all digits are entered"
        />
        <ToggleSetting
          label="Show Hints"
          description="Display helpful hints during practice"
          defaultChecked
        />
      </div>
    </div>
  )
}

export default GamePreferencesSection
