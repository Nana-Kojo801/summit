import {
  Brain,
  Calendar,
  Crown,
  Home,
  LogOut,
  Settings,
  ShoppingBag,
  Target,
  TrendingUp,
  Trophy,
  User,
  Users,
  Zap,
} from 'lucide-react'
import NavItem from './nav-item'

const DesktopSidebar = () => {
  return (
    <aside className="hidden lg:flex lg:flex-shrink-0">
      <div className="flex flex-col w-64 border-r border-border bg-card">
        {/* Logo */}
        <div className="flex items-center gap-3 h-16 px-6 border-b border-border">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Ciphra
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <NavItem
            to="/app"
            icon={<Home className="h-5 w-5" />}
            label="Dashboard"
          />
          <NavItem
            to="/app/practice"
            icon={<Target className="h-5 w-5" />}
            label="Practice"
          />
          <NavItem
            to="/app/daily"
            icon={<Calendar className="h-5 w-5" />}
            label="Daily Challenge"
            badge="NEW"
          />
          <NavItem
            to="/app/multiplayer"
            icon={<Zap className="h-5 w-5" />}
            label="Multiplayer"
          />
          <NavItem
            to="/app/leaderboard"
            icon={<Trophy className="h-5 w-5" />}
            label="Leaderboard"
          />
          <NavItem
            to="/app/friends"
            icon={<Users className="h-5 w-5" />}
            label="Friends"
          />
          <NavItem
            to="/app/analytics"
            icon={<TrendingUp className="h-5 w-5" />}
            label="Analytics"
          />
          <NavItem
            to="/app/store"
            icon={<ShoppingBag className="h-5 w-5" />}
            label="Store"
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
          />
          <NavItem
            to="/app/settings"
            icon={<Settings className="h-5 w-5" />}
            label="Settings"
          />
        </nav>

        {/* User Card */}
        <div className="p-3 border-t border-border">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer group">
            <div className="relative">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold">
                JD
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-chart-3 border-2 border-card rounded-full" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-foreground truncate">
                John Doe
              </div>
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <Crown className="h-3 w-3 text-chart-4" />
                ELO: 1845
              </div>
            </div>
            <LogOut className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </div>
    </aside>
  )
}

export default DesktopSidebar
