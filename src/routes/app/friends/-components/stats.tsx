import { Clock, Mail, Users } from "lucide-react"
import { friends, pendingRequests } from "../-mock-data"

const Stats = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
      <div className="bg-card border border-border rounded-xl p-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-1.5 rounded-lg bg-primary/10">
            <Users className="h-4 w-4 text-primary" />
          </div>
          <span className="text-xs text-muted-foreground">Friends</span>
        </div>
        <span className="text-2xl font-bold text-foreground">
          {friends.length}
        </span>
      </div>
      <div className="bg-card border border-border rounded-xl p-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-1.5 rounded-lg bg-chart-3/10">
            <Clock className="h-4 w-4 text-chart-3" />
          </div>
          <span className="text-xs text-muted-foreground">Online</span>
        </div>
        <span className="text-2xl font-bold text-foreground">
          {friends.filter((f) => f.status === 'online').length}
        </span>
      </div>
      <div className="bg-card border border-border rounded-xl p-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-1.5 rounded-lg bg-accent/10">
            <Mail className="h-4 w-4 text-accent" />
          </div>
          <span className="text-xs text-muted-foreground">Requests</span>
        </div>
        <span className="text-2xl font-bold text-foreground">
          {pendingRequests.length}
        </span>
      </div>
    </div>
  )
}

export default Stats
