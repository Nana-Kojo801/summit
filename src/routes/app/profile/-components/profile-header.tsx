import { Camera, Edit, Mail, Calendar } from "lucide-react"

const ProfileHeader = () => {
  return (
    <div className="bg-card border border-border rounded-lg lg:rounded-2xl p-4 sm:p-5 lg:p-6 mb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-5 lg:mb-6">
        <div className="relative">
          <div className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24 rounded-full bg-primary flex items-center justify-center text-white text-xl sm:text-2xl font-bold">
            YO
          </div>
          <button className="absolute bottom-0 right-0 p-1.5 sm:p-2 rounded-full bg-primary text-white hover:bg-primary/90 transition-colors shadow-lg">
            <Camera className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 sm:gap-3 mb-1.5 sm:mb-2">
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground">
              YourUsername
            </h1>
            <button className="p-1 sm:p-1.5 hover:bg-muted rounded-lg transition-colors">
              <Edit className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-muted-foreground" />
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1.5 sm:gap-y-2 text-muted-foreground text-xs sm:text-sm">
            <div className="flex items-center gap-1 sm:gap-1.5">
              <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>you@example.com</span>
            </div>
            <div className="flex items-center gap-1 sm:gap-1.5">
              <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>Joined Feb 2024</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:gap-4 pt-4 sm:pt-5 lg:pt-6 border-t border-border">
        <div className="text-center">
          <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-0.5 sm:mb-1">
            1,845
          </div>
          <div className="text-[10px] sm:text-xs lg:text-sm text-muted-foreground">
            ELO Rating
          </div>
        </div>
        <div className="text-center">
          <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-0.5 sm:mb-1">
            156
          </div>
          <div className="text-[10px] sm:text-xs lg:text-sm text-muted-foreground">
            Matches
          </div>
        </div>
        <div className="text-center">
          <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-0.5 sm:mb-1">
            68%
          </div>
          <div className="text-[10px] sm:text-xs lg:text-sm text-muted-foreground">
            Win Rate
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileHeader
