import { Globe, Plus, Lock } from 'lucide-react'

const CreateRoomTab = () => {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Room Type */}
      <div className="bg-card border border-border rounded-2xl p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-bold text-foreground mb-3 sm:mb-4">
          Room Type
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <button className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-xl border-2 border-primary bg-primary/10 text-foreground transition-all">
            <Globe className="h-5 w-5 flex-shrink-0" />
            <div className="text-center sm:text-left">
              <div className="font-semibold text-xs sm:text-sm">Public</div>
              <div className="text-[10px] sm:text-xs text-muted-foreground">
                Anyone can join
              </div>
            </div>
          </button>
          <button className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-xl border-2 border-border bg-background hover:border-primary hover:bg-primary/5 text-foreground transition-all">
            <Lock className="h-5 w-5 flex-shrink-0" />
            <div className="text-center sm:text-left">
              <div className="font-semibold text-xs sm:text-sm">Private</div>
              <div className="text-[10px] sm:text-xs text-muted-foreground">
                Invite only
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Game Mode */}
      <div className="bg-card border border-border rounded-2xl p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-bold text-foreground mb-3 sm:mb-4">
          Game Mode
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button className="p-3 sm:p-4 rounded-xl border-2 border-primary bg-primary/10 text-left transition-all">
            <div className="font-semibold text-xs sm:text-sm text-foreground mb-1">
              Standard
            </div>
            <div className="text-[10px] sm:text-xs text-muted-foreground">
              10 questions, medium difficulty
            </div>
          </button>
          <button className="p-3 sm:p-4 rounded-xl border-2 border-border bg-background hover:border-primary hover:bg-primary/5 text-left transition-all">
            <div className="font-semibold text-xs sm:text-sm text-foreground mb-1">
              Speed Round
            </div>
            <div className="text-[10px] sm:text-xs text-muted-foreground">
              5 questions, 30 seconds
            </div>
          </button>
          <button className="p-3 sm:p-4 rounded-xl border-2 border-border bg-background hover:border-primary hover:bg-primary/5 text-left transition-all">
            <div className="font-semibold text-xs sm:text-sm text-foreground mb-1">
              Expert
            </div>
            <div className="text-[10px] sm:text-xs text-muted-foreground">
              15 questions, hard difficulty
            </div>
          </button>
          <button className="p-3 sm:p-4 rounded-xl border-2 border-border bg-background hover:border-primary hover:bg-primary/5 text-left transition-all">
            <div className="font-semibold text-xs sm:text-sm text-foreground mb-1">
              Custom
            </div>
            <div className="text-[10px] sm:text-xs text-muted-foreground">
              Set your own rules
            </div>
          </button>
        </div>
      </div>

      {/* Room Name */}
      <div className="bg-card border border-border rounded-2xl p-4 sm:p-6">
        <h3 className="text-base sm:text-lg font-bold text-foreground mb-3 sm:mb-4">
          Room Name (Optional)
        </h3>
        <input
          type="text"
          placeholder="e.g., Math Masters Only"
          className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm sm:text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
        />
      </div>

      {/* Create Button */}
      <button className="w-full flex items-center justify-center gap-2 sm:gap-3 px-6 py-3 sm:py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-bold text-base sm:text-lg shadow-lg shadow-primary/20 transition-all active:scale-[0.98]">
        <Plus className="h-5 w-5" />
        Create Room
      </button>
    </div>
  )
}

export default CreateRoomTab
