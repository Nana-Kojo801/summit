import { Brain } from 'lucide-react'

const SplashScreen = () => {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 flex items-center justify-center">
      <div className="flex flex-col items-center gap-8 animate-fade-in">
        {/* Logo Container with Pulse Animation */}
        <div className="relative">
          {/* Outer Glow Ring */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-3xl blur-2xl opacity-30 animate-pulse" />
          
          {/* Main Logo Card */}
          <div className="relative flex items-center justify-center w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-2xl shadow-2xl shadow-primary/50 animate-bounce-subtle">
            <Brain className="w-14 h-14 text-white" strokeWidth={2.5} />
          </div>
        </div>

        {/* App Name */}
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
            Ciphra
          </h1>
          <p className="text-sm text-muted-foreground font-medium">
            Master Mental Math
          </p>
        </div>

        {/* Loading Indicator */}
        <div className="flex flex-col items-center gap-3">
          {/* Spinner */}
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
            <div className="absolute inset-0 border-4 border-transparent border-t-primary rounded-full animate-spin" />
          </div>
          <span className="text-xs text-muted-foreground animate-pulse">
            Loading...
          </span>
        </div>
      </div>

      {/* Floating Particles Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/30 rounded-full animate-float-slow" />
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-accent/20 rounded-full animate-float-medium" />
        <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-primary/20 rounded-full animate-float-fast" />
        <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-accent/30 rounded-full animate-float-slow" />
      </div>
    </div>
  )
}

export default SplashScreen