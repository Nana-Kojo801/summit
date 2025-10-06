import FeatureCard from './feature-card'
import { Trophy, Users, Target, Zap, TrendingUp, Award } from 'lucide-react'

const FeaturesSection = () => {
  return (
    <section
      id="features"
      className="py-20 sm:py-32 bg-gradient-to-b from-background to-muted/30"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Everything You Need to Excel
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to make mental math training competitive,
            social, and addictive.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Feature Cards */}
          <FeatureCard
            icon={<Trophy className="h-8 w-8" />}
            title="ELO Rating System"
            description="Compete in ranked matches and climb the global leaderboard with Chess.com-style ELO ratings."
            gradient="from-primary to-primary/70"
          />
          <FeatureCard
            icon={<Users className="h-8 w-8" />}
            title="Social & Friends"
            description="Add friends, chat during matches, and compete in private rooms with your crew."
            gradient="from-accent to-accent/70"
          />
          <FeatureCard
            icon={<Target className="h-8 w-8" />}
            title="Daily Challenges"
            description="Fresh challenges every day with dedicated leaderboards and exclusive rewards."
            gradient="from-chart-3 to-chart-3/70"
          />
          <FeatureCard
            icon={<Zap className="h-8 w-8" />}
            title="Multiple Game Modes"
            description="From quick addition drills to complex pattern recognition - something for everyone."
            gradient="from-chart-4 to-chart-4/70"
          />
          <FeatureCard
            icon={<TrendingUp className="h-8 w-8" />}
            title="Advanced Analytics"
            description="Track your progress over time with detailed stats on speed, accuracy, and performance."
            gradient="from-chart-5 to-chart-5/70"
          />
          <FeatureCard
            icon={<Award className="h-8 w-8" />}
            title="Achievements"
            description="Unlock achievements for milestones, streaks, and tournament victories."
            gradient="from-primary to-accent"
          />
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
