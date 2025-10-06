const HeroSection = () => {
  return (
    <section className="relative overflow-hidden py-20 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 pointer-events-none" />
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl mb-6">
            <span className="block text-foreground">Master Mental Math</span>
            <span className="block bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
              Like Never Before
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-muted-foreground mb-10">
            Join thousands of players in the ultimate competitive mental math
            experience. Challenge friends, climb leaderboards, and sharpen your
            mind with daily challenges.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button className="w-full sm:w-auto rounded-xl bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-2xl shadow-primary/30 hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-primary/40">
              Start Training Free
            </button>
            <button className="w-full sm:w-auto rounded-xl border-2 border-primary/20 bg-background/50 backdrop-blur px-8 py-4 text-base font-semibold text-foreground hover:bg-primary/5 hover:border-primary/40 transition-all">
              Watch Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
