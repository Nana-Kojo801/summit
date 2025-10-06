export default function OperationProgress({ operation, accuracy, games }: any) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5 sm:mb-2">
        <span className="text-xs sm:text-sm font-medium text-foreground">
          {operation}
        </span>
        <span className="text-xs sm:text-sm text-muted-foreground">
          {games} games • {accuracy}%
        </span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-500"
          style={{ width: `${accuracy}%` }}
        />
      </div>
    </div>
  )
}
