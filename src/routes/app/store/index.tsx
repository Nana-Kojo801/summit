import { createFileRoute } from '@tanstack/react-router'
import { ShoppingBag } from 'lucide-react'
import PremiumSection from './-components/premium-section'
import ThemesSection from './-components/themes-section'
import AvatarSection from './-components/avatar-section'
import EffectsSection from './-components/effects-section'
import SoundsSection from './-components/sounds-section'
import RemoveAdsSection from './-components/remove-ads-section'

export const Route = createFileRoute('/app/store/')({
  component: StorePage,
})


function StorePage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2.5 mb-1.5 sm:mb-2">
          <div className="p-1.5 sm:p-2 rounded-lg bg-accent/10">
            <ShoppingBag className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">Store</h1>
        </div>
        <p className="text-sm lg:text-base text-muted-foreground">Customize your experience with themes, avatars, and effects</p>
      </div>

      {/* Premium Featured Card */}
      <PremiumSection />

      {/* Themes Section - List Layout */}
      <ThemesSection />

      {/* Avatar Packs Section */}
      <AvatarSection />

      {/* Effects Section */}
      <EffectsSection />

      {/* Sound Packs Section */}
      <SoundsSection />

      {/* Remove Ads */}
      <RemoveAdsSection />
    </div>
  )
}