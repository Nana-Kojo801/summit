import { createFileRoute } from '@tanstack/react-router'
import HeaderNav from './-components/header-nav'
import HeroSection from './-components/hero-section'
import FeaturesSection from './-components/features-section'
import GameModesSection from './-components/game-modes-section'
import CtaSection from './-components/cta-section'
import Footer from './-components/footer'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header/Nav */}
      <HeaderNav />

      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <FeaturesSection />

      {/* Game Modes Section */}
      <GameModesSection />

      {/* CTA Section */}
      <CtaSection />

      {/* Footer */}
      <Footer />
    </div>
  )
}

