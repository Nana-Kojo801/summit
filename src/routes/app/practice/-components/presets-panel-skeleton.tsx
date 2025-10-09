import { Skeleton } from "@/components/ui/skeleton";
import { Bookmark } from "lucide-react";

export function PresetsPanelSkeleton() {
  return (
    <div className="bg-gradient-to-br from-card to-card/50 border border-border rounded-2xl p-4 sm:p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="p-2 rounded-lg bg-accent/10">
            <Bookmark className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-foreground">
            Saved Presets
          </h2>
        </div>
        <Skeleton className="h-9 w-16 sm:w-20 rounded-md" />
      </div>

      <div className="grid sm:grid-cols-2 gap-2 sm:gap-3">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="group relative flex items-start gap-3 p-3 rounded-xl border-2 border-border bg-background/50"
          >
            {/* Preset Icon Skeleton */}
            <Skeleton className="flex-shrink-0 w-10 h-10 rounded-lg" />

            {/* Preset Info Skeleton */}
            <div className="flex-1 min-w-0 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}