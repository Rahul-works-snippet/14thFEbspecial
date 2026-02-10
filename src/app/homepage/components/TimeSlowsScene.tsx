export default function TimeSlowsScene() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 overflow-hidden reveal">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-accent/5 to-background" />
      {/* Subtle Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)]?.map((_, i) => (
          <div
            key={`time-particle-${i}`}
            className="absolute w-1 h-1 bg-white/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <p className="text-2xl md:text-4xl text-white font-light mb-12 leading-relaxed">
          "It's strange…<br />
          <span className="italic font-serif">
            how one person can walk into your life<br />
            and quietly become your happiness.
          </span>"
        </p>

        {/* Photo Gallery Placeholder */}
        <div className="mt-20">
          <h3 className="text-xl md:text-2xl text-muted-foreground font-light mb-10 italic">
            Moments I Wish I Could Pause
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[...Array(6)]?.map((_, i) => (
              <div
                key={`photo-placeholder-${i}`}
                className="group relative aspect-square rounded-3xl overflow-hidden glass border-2 border-border hover:border-primary/50 transition-all duration-500 cursor-pointer"
              >
                {/* Placeholder for photos */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20 flex items-center justify-center">
                  <span className="text-6xl opacity-50 group-hover:scale-110 transition-transform duration-500">
                    📸
                  </span>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-sm font-medium">Memory #{i + 1}</span>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm text-muted-foreground italic">
            (Placeholder for our favorite moments together in future )
          </p>
        </div>
      </div>
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
}