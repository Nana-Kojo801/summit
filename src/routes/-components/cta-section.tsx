const CtaSection = () => {
  return (
    <section className="py-20 sm:py-32 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
          Ready to Challenge Your Mind?
        </h2>
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
          Join thousands of players training their mental math skills every day.
          Start free and upgrade anytime.
        </p>
        <button className="rounded-xl bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground shadow-2xl shadow-primary/30 hover:bg-primary/90 transition-all hover:scale-105 hover:shadow-primary/40">
          Get Started Now - It's Free
        </button>
      </div>
    </section>
  )
}

export default CtaSection
