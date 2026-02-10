'use client';
import { useEffect, useState } from 'react';

export default function RealizationScene() {
  const [showText1, setShowText1] = useState(false)
  const [showText2, setShowText2] = useState(false)

  useEffect(() => {
    const timer1 = setTimeout(() => setShowText1(true), 500)
    const timer2 = setTimeout(() => setShowText2(true), 3000)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 overflow-hidden reveal">
      {/* Warm Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-primary/20 to-accent/20" />
      {/* Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
      {/* Heartbeat Pulse Effect */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-32 h-32 bg-primary/20 rounded-full animate-pulse-glow" />
      </div>
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {showText1 && (
          <p className="text-xl md:text-3xl text-white font-light mb-16 leading-relaxed animate-fade-in">
            "Somewhere between our conversations,<br />
            laughter, and silences…<br />
            <span className="italic font-serif">I realized something.</span>"
          </p>
        )}

        {showText2 && (
          <div className="animate-fade-in-up">
            <p className="text-3xl md:text-5xl lg:text-6xl font-serif text-white mb-8 leading-tight">
              "I don't just <span className="italic">like</span> having you in my life…
            </p>
            <p className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold gradient-text leading-tight">
              I love that it's you."
            </p>
          </div>
        )}
      </div>
      {/* Floating Hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)]?.map((_, i) => (
          <div
            key={`realization-heart-${i}`}
            className="absolute text-3xl opacity-30 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${6 + Math.random() * 4}s`,
            }}
          >
            💖
          </div>
        ))}
      </div>
      {/* Bottom Warm Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-secondary/30 rounded-full blur-[150px] pointer-events-none" />
    </section>
  );
}