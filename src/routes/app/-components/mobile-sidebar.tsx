import {
  Brain,
  X,
  Home,
  Target,
  Calendar,
  Zap,
  Trophy,
  Users,
  TrendingUp,
  ShoppingBag,
  User,
  Settings,
} from 'lucide-react'
import NavItem from './nav-item'

const MobileSidebar = ({
  setSidebarOpen,
}: {
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>
}) => {
  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={() => setSidebarOpen(false)}
      />
      <div className="absolute inset-y-0 left-0 w-64 bg-card border-r border-border shadow-xl animate-in slide-in-from-left duration-300">
        {/* Mobile Logo */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
              <Brain className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Ciphra
            </span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav className="px-3 py-4 space-y-1 overflow-y-auto h-[calc(100vh-4rem)]">
          <NavItem
            to="/app"
            icon={<Home className="h-5 w-5" />}
            label="Dashboard"
            onClick={() => setSidebarOpen(false)}
          />
          <NavItem
            to="/app/practice"
            icon={<Target className="h-5 w-5" />}
            label="Practice"
            onClick={() => setSidebarOpen(false)}
          />
          <NavItem
            to="/app/daily"
            icon={<Calendar className="h-5 w-5" />}
            label="Daily Challenge"
            badge="NEW"
            onClick={() => setSidebarOpen(false)}
          />
          <NavItem
            to="/app/multiplayer"
            icon={<Zap className="h-5 w-5" />}
            label="Multiplayer"
            onClick={() => setSidebarOpen(false)}
          />
          <NavItem
            to="/app/leaderboard"
            icon={<Trophy className="h-5 w-5" />}
            label="Leaderboard"
            onClick={() => setSidebarOpen(false)}
          />
          <NavItem
            to="/app/friends"
            icon={<Users className="h-5 w-5" />}
            label="Friends"
            onClick={() => setSidebarOpen(false)}
          />
          <NavItem
            to="/app/analytics"
            icon={<TrendingUp className="h-5 w-5" />}
            label="Analytics"
            onClick={() => setSidebarOpen(false)}
          />
          <NavItem
            to="/app/store"
            icon={<ShoppingBag className="h-5 w-5" />}
            label="Store"
            onClick={() => setSidebarOpen(false)}
          />

          <div className="pt-4 pb-2 px-3">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Account
            </div>
          </div>

          <NavItem
            to="/app/profile"
            icon={<User className="h-5 w-5" />}
            label="Profile"
            onClick={() => setSidebarOpen(false)}
          />
          <NavItem
            to="/app/settings"
            icon={<Settings className="h-5 w-5" />}
            label="Settings"
            onClick={() => setSidebarOpen(false)}
          />
        </nav>
      </div>
    </div>
  )
}

export default MobileSidebar
