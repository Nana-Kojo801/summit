import { Clock, Trophy } from 'lucide-react'
import GameModeCard from './game-mode-card'

const GameModesSection = () => {
  return (
    <section id="modes" className="py-20 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Train Your Way
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose from multiple game modes designed for every skill level and
            training goal.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          <GameModeCard
            icon={<Clock className="h-12 w-12" />}
            title="Offline Practice"
            description="Sharpen your skills at your own pace. Customize difficulty, timing intervals, and number ranges. Perfect for warm-ups and focused training."
            features={[
              'Customizable difficulty',
              'No pressure',
              'Track personal bests',
            ]}
            color="primary"
          />
          <GameModeCard
            icon={<Trophy className="h-12 w-12" />}
            title="Competitive Matches"
            description="Face off against players worldwide in real-time matches. Win to climb the ELO ladder and prove you're the fastest calculator alive."
            features={[
              'ELO-based matchmaking',
              'Real-time competition',
              'Rank up system',
            ]}
            color="accent"
          />
        </div>
      </div>
    </section>
  )
}

export default GameModesSection
