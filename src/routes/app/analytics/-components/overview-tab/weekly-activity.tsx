import { weeklyData } from '../../-mock-data'

const WeeklyActivity = () => {
  const maxGames = Math.max(...weeklyData.map((d) => d.games))
  return (
    <div className="bg-card border border-border rounded-lg lg:rounded-2xl p-3 sm:p-4 lg:p-6">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h3 className="text-base sm:text-lg font-bold text-foreground">
          Weekly Activity
        </h3>
        <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded bg-primary"></div>
          <span>Games</span>
        </div>
      </div>
      <div className="space-y-2.5 sm:space-y-3">
        {weeklyData.map((day, idx) => (
          <div key={idx} className="flex items-center gap-2 sm:gap-3">
            <span className="text-xs sm:text-sm font-medium text-muted-foreground w-7 sm:w-8 lg:w-10">
              {day.day}
            </span>
            <div className="flex-1 bg-muted rounded-full h-7 sm:h-8 lg:h-10 relative overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-primary rounded-full transition-all duration-500"
                style={{ width: `${(day.games / maxGames) * 100}%` }}
              />
              <div className="absolute inset-0 flex items-center px-2.5 sm:px-3 lg:px-4">
                <span className="text-[10px] sm:text-xs lg:text-sm font-semibold text-foreground">
                  {day.games} games
                </span>
              </div>
            </div>
            <span className="text-xs sm:text-sm font-medium text-chart-3 w-10 sm:w-12 lg:w-16 text-right">
              {day.accuracy}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WeeklyActivity
