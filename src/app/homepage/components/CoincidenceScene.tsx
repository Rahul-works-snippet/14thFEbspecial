'use client';
import { useState, useEffect } from 'react';

export default function CoincidenceScene() {
  const [dot1Position, setDot1Position] = useState({ x: 20, y: 50 })
  const [dot2Position, setDot2Position] = useState({ x: 80, y: 50 })
  const [showBurst, setShowBurst] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setDot1Position(prev => ({
        x: Math.min(prev?.x + 1, 48),
        y: 50 + Math.sin(prev?.x / 5) * 10,
      }))
      setDot2Position(prev => ({
        x: Math.max(prev?.x - 1, 52),
        y: 50 + Math.cos(prev?.x / 5) * 10,
      }))

      if (dot1Position?.x >= 48 && dot2Position?.x <= 52) {
        setShowBurst(true)
        clearInterval(interval)
      }
    }, 50)

    return () => clearInterval(interval)
  }, [dot1Position?.x, dot2Position?.x])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 overflow-hidden reveal">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)]?.map((_, i) => (
          <div
            key={`particle-coincidence-${i}`}
            className="absolute w-2 h-2 bg-primary/30 rounded-full animate-particle-float"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <p className="text-xl md:text-3xl text-white font-light mb-16 leading-relaxed">
          "Some meetings are accidents…<br />
          <span className="italic font-serif">Ours felt like destiny pretending to be coincidence.</span>"
        </p>

        {/* Animated Dots Meeting */}
        <div className="relative w-full max-w-2xl mx-auto h-64 mb-16">
          {/* Dot 1 */}
          <div
            className="absolute w-8 h-8 bg-primary rounded-full glow-pink transition-all duration-100"
            style={{
              left: `${dot1Position?.x}%`,
              top: `${dot1Position?.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
          />

          {/* Dot 2 */}
          <div
            className="absolute w-8 h-8 bg-accent rounded-full glow-lavender transition-all duration-100"
            style={{
              left: `${dot2Position?.x}%`,
              top: `${dot2Position?.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
          />

          {/* Burst Effect */}
          {showBurst && (
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-32 h-32 bg-gradient-to-r from-primary via-accent to-secondary rounded-full animate-pulse-glow" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl animate-scale-in">✨</span>
              </div>
            </div>
          )}
        </div>

        <p className="text-lg md:text-2xl text-muted-foreground font-light leading-relaxed">
          "And since that moment…<br />
          <span className="text-white italic">life has been a little softer.</span>"
        </p>
      </div>
    </section>
  );
}