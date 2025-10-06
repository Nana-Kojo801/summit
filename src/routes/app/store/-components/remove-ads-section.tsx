const RemoveAdsSection = () => {
  return (
    <div className="bg-card border border-border rounded-lg lg:rounded-2xl p-4 sm:p-5 lg:p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-foreground mb-1.5 sm:mb-2">
            Remove Ads Forever
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Enjoy an ad-free experience with a one-time purchase
          </p>
        </div>
        <button className="px-4 sm:px-5 lg:px-6 py-2.5 sm:py-3 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors whitespace-nowrap">
          Purchase for $2.99
        </button>
      </div>
    </div>
  )
}

export default RemoveAdsSection
