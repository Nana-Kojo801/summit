import { Crown, Check } from "lucide-react"

const PremiumSection = () => {
  return (
    <div className="relative bg-card border border-primary/20 rounded-lg lg:rounded-2xl p-4 sm:p-5 lg:p-6 mb-6 sm:mb-8 overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-primary/3 rounded-full blur-3xl" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4 sm:mb-5 lg:mb-6">
          <div>
            <div className="flex items-center gap-2 sm:gap-2.5 mb-2 sm:mb-3">
              <div className="p-1.5 sm:p-2 rounded-lg bg-primary/10">
                <Crown className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground">
                Ciphra Premium
              </h2>
            </div>
            <p className="text-muted-foreground text-xs sm:text-sm lg:text-base mb-4 sm:mb-5 lg:mb-6">
              Unlock unlimited access to all game modes, advanced analytics, and
              exclusive cosmetics
            </p>

            <div className="grid sm:grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-1.5 sm:gap-y-2 mb-4 sm:mb-5 lg:mb-6">
              {[
                'Unlimited daily challenges & practice',
                'Unlimited multiplayer games',
                'Advanced analytics & insights',
                'All cosmetics included',
                'Ad-free experience',
                'Priority support',
              ].map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-1.5 sm:gap-2 text-foreground text-xs sm:text-sm"
                >
                  <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0 text-chart-3" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
          <button className="px-4 sm:px-5 lg:px-6 py-2.5 sm:py-3 rounded-lg lg:rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors">
            <div className="text-left">
              <div className="text-xs sm:text-sm opacity-90">Monthly</div>
              <div className="text-lg sm:text-xl">$4.99/month</div>
            </div>
          </button>
          <button className="px-4 sm:px-5 lg:px-6 py-2.5 sm:py-3 rounded-lg lg:rounded-xl bg-muted text-foreground border border-border font-bold hover:bg-muted/70 transition-colors">
            <div className="text-left">
              <div className="text-xs sm:text-sm flex items-center gap-2">
                Annual
                <span className="px-1.5 sm:px-2 py-0.5 bg-chart-3/20 text-chart-3 rounded-full text-[10px] sm:text-xs font-bold">
                  SAVE 17%
                </span>
              </div>
              <div className="text-lg sm:text-xl">$49.99/year</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}

export default PremiumSection
