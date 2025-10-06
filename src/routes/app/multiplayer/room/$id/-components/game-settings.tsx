import { Target, Zap, Clock, Settings } from 'lucide-react'
import { roomSettings } from '../-mock-data'

function SettingItem({
  icon: Icon,
  label,
  value,
}: {
  icon: any
  label: string
  value: string
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-1.5 sm:gap-2">
        <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-muted-foreground" />
        <span className="text-xs sm:text-sm text-muted-foreground">
          {label}
        </span>
      </div>
      <span className="text-xs sm:text-sm font-semibold text-foreground">
        {value}
      </span>
    </div>
  )
}

const GameSettings = () => {
  const isHost = true
  return (
    <div className="space-y-3 sm:space-y-4">
      <h2 className="text-base sm:text-lg font-bold text-foreground">
        Game Settings
      </h2>

      <div className="bg-card border border-border rounded-lg lg:rounded-2xl p-3 sm:p-4 lg:p-6">
        <div className="space-y-3 sm:space-y-4">
          <SettingItem
            icon={Target}
            label="Game Mode"
            value={roomSettings.mode}
          />
          <SettingItem
            icon={Zap}
            label="Questions"
            value={String(roomSettings.questions)}
          />
          <SettingItem
            icon={Clock}
            label="Time Limit"
            value={roomSettings.timeLimit}
          />
          <SettingItem
            icon={Settings}
            label="Difficulty"
            value={roomSettings.difficulty}
          />
        </div>

        <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-border">
          <div className="text-xs sm:text-sm font-medium text-foreground mb-1.5 sm:mb-2">
            Operations
          </div>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {roomSettings.operations.map((op) => (
              <span
                key={op}
                className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-primary/10 text-primary text-[10px] sm:text-xs font-medium"
              >
                {op}
              </span>
            ))}
          </div>
        </div>

        {isHost && (
          <button className="w-full mt-3 sm:mt-4 px-3 sm:px-4 py-2 rounded-lg border border-border text-foreground text-xs sm:text-sm font-medium hover:bg-muted transition-colors">
            Edit Settings
          </button>
        )}
      </div>

      {/* Room Actions */}
      <div className="bg-card border border-destructive/20 rounded-lg lg:rounded-2xl p-3 sm:p-4 lg:p-6">
        <h3 className="text-xs sm:text-sm font-bold text-foreground mb-2.5 sm:mb-3">
          Room Actions
        </h3>
        <div className="space-y-1.5 sm:space-y-2">
          <button className="w-full px-3 sm:px-4 py-2 rounded-lg bg-muted text-foreground text-xs sm:text-sm font-medium hover:bg-muted/70 transition-colors">
            Invite Friends
          </button>
          <button className="w-full px-3 sm:px-4 py-2 rounded-lg border border-destructive text-destructive text-xs sm:text-sm font-medium hover:bg-destructive hover:text-white transition-colors">
            Leave Room
          </button>
        </div>
      </div>
    </div>
  )
}

export default GameSettings
