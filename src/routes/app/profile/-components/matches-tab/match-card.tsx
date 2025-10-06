export default function MatchCard({ opponent, result, score, date }: any) {
  return (
    <div className="bg-card border border-border rounded-lg sm:rounded-xl lg:rounded-2xl p-4 hover:border-primary/30 transition-colors">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="h-10 sm:h-12 w-10 sm:w-12 rounded-full bg-primary flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
            {opponent.substring(0, 2).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm sm:text-base text-foreground truncate">
              vs {opponent}
            </h3>
            <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-muted-foreground">
              <span>{score}</span>
              <span>•</span>
              <span>{date}</span>
            </div>
          </div>
        </div>
        <div
          className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-semibold whitespace-nowrap ${result === 'win' ? 'bg-chart-3/10 text-chart-3' : 'bg-destructive/10 text-destructive'}`}
        >
          {result === 'win' ? 'Victory' : 'Defeat'}
        </div>
      </div>
    </div>
  )
}
