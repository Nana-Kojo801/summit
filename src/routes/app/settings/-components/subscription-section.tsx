import { Crown, Check } from 'lucide-react'

const SubscriptionSection = () => {
  return (
    <div className="bg-card border border-primary/20 rounded-lg lg:rounded-2xl p-5 sm:p-4 lg:p-6">
      <div className="flex items-center gap-3 mb-5 lg:mb-6">
        <div className="p-2 rounded-lg bg-primary/10">
          <Crown className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1">
          <h2 className="text-base sm:text-lg font-bold text-foreground">
            Subscription
          </h2>
          <p className="text-xs text-muted-foreground">
            Manage your premium membership
          </p>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold">
          FREE
        </div>
      </div>

      {/* Current Plan */}
      <div className="bg-muted/30 border border-border rounded-lg lg:rounded-xl p-4 mb-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-foreground">
              Free Plan
            </h3>
            <p className="text-xs text-muted-foreground mt-1">
              Basic features with limited access
            </p>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Check className="h-3.5 w-3.5 text-chart-3 flex-shrink-0" />
            <span>1 Daily Challenge per day</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Check className="h-3.5 w-3.5 text-chart-3 flex-shrink-0" />
            <span>Basic practice modes</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Check className="h-3.5 w-3.5 text-chart-3 flex-shrink-0" />
            <span>5 multiplayer games per day</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Check className="h-3.5 w-3.5 text-chart-3 flex-shrink-0" />
            <span>Basic analytics</span>
          </div>
        </div>
      </div>

      {/* Premium Plans */}
      <div className="space-y-3">
        <div className="bg-primary rounded-lg lg:rounded-xl p-5 sm:p-4 text-white relative overflow-hidden">
          <div className="absolute top-2 right-2 px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded-full text-xs font-bold">
            POPULAR
          </div>
          <div className="relative z-10">
            <div className="flex items-end gap-2 mb-3">
              <span className="text-2xl sm:text-3xl font-bold">$4.99</span>
              <span className="text-xs sm:text-sm opacity-80 mb-1">/month</span>
            </div>
            <h3 className="text-sm sm:text-base font-bold mb-3">
              Ciphra Premium
            </h3>
            <div className="space-y-1.5 mb-4">
              <div className="flex items-center gap-2 text-xs">
                <Check className="h-3.5 w-3.5 flex-shrink-0" />
                <span>Unlimited daily challenges & mini-games</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Check className="h-3.5 w-3.5 flex-shrink-0" />
                <span>Unlimited multiplayer games</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Check className="h-3.5 w-3.5 flex-shrink-0" />
                <span>Advanced analytics & insights</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Check className="h-3.5 w-3.5 flex-shrink-0" />
                <span>Exclusive badges & themes</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Check className="h-3.5 w-3.5 flex-shrink-0" />
                <span>Priority customer support</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Check className="h-3.5 w-3.5 flex-shrink-0" />
                <span>Ad-free experience</span>
              </div>
            </div>
            <button className="w-full px-4 py-2.5 rounded-lg bg-white text-primary font-bold text-sm hover:bg-white/90 transition-colors">
              Upgrade to Premium
            </button>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg lg:rounded-xl p-4">
          <div className="flex items-end gap-2 mb-3">
            <span className="text-xl sm:text-2xl font-bold text-foreground">
              $49.99
            </span>
            <span className="text-xs sm:text-sm text-muted-foreground mb-1">
              /year
            </span>
            <span className="px-2 py-0.5 bg-chart-3/20 text-chart-3 rounded-full text-xs font-bold mb-1">
              SAVE 17%
            </span>
          </div>
          <h3 className="text-sm sm:text-base font-bold text-foreground mb-2">
            Annual Premium
          </h3>
          <p className="text-xs text-muted-foreground mb-4">
            All Premium features at a discounted price
          </p>
          <button className="w-full px-4 py-2.5 rounded-lg bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-colors">
            Upgrade to Annual
          </button>
        </div>
      </div>

      <div className="mt-4 text-center">
        <button className="text-xs text-muted-foreground hover:text-foreground transition-colors underline">
          Restore Purchases
        </button>
      </div>
    </div>
  )
}

export default SubscriptionSection
