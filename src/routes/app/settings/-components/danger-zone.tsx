import { LogOut } from "lucide-react"

const DangerZone = () => {
  return (
    <div className="bg-card border border-destructive/20 rounded-lg lg:rounded-2xl p-5 sm:p-4 lg:p-6">
      <div className="flex items-center gap-3 mb-5 lg:mb-6">
        <div className="p-2 rounded-lg bg-destructive/10">
          <LogOut className="h-5 w-5 text-destructive" />
        </div>
        <h2 className="text-base sm:text-lg font-bold text-destructive">
          Danger Zone
        </h2>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <button className="px-4 py-2.5 rounded-lg bg-muted text-foreground text-sm font-semibold hover:bg-muted/70 transition-colors">
          Log Out
        </button>
        <button className="px-4 py-2.5 rounded-lg border border-destructive text-destructive text-sm font-semibold hover:bg-destructive hover:text-white transition-colors">
          Delete Account
        </button>
      </div>
    </div>
  )
}

export default DangerZone
