'use client';
import { useState, useEffect } from 'react';

interface OpeningSceneProps {
  onBegin: () => void
}

export default function OpeningScene({ onBegin }: OpeningSceneProps) {
  const [showStars, setShowStars] = useState(false)
  const [showText1, setShowText1] = useState(false)
  const [showText2, setShowText2] = useState(false)
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const timer1 = setTimeout(() => setShowStars(true), 500)
    const timer2 = setTimeout(() => setShowText1(true), 1500)
    const timer3 = setTimeout(() => setShowText2(true), 5000)
    const timer4 = setTimeout(() => setShowButton(true), 8000)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
      clearTimeout(timer4)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background grain-overlay">
      {/* Stars Background */}
      <div className="absolute inset-0">
        {showStars && (
          <>
            {[...Array(50)].map((_, i) => (
              <div
                key={`star-${i}`}
                className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  opacity: Math.random() * 0.7 + 0.3,
                }}
              />
            ))}
          </>
        )}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />

      {/* Text Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {showText1 && (
          <p className="text-lg md:text-2xl text-muted-foreground font-light mb-8 animate-fade-in leading-relaxed">
            "In a world full of random chances…<br />
            something extremely unlikely happened."
          </p>
        )}

        {showText2 && (
          <p className="text-2xl md:text-4xl text-white font-serif italic mb-16 animate-fade-in-up leading-relaxed">
            "Against a probability close to zero…<br />
            I met you, <span className="gradient-text font-bold">Avika</span>."
          </p>
        )}

        {showButton && (
          <button
            onClick={onBegin}
            className="group relative px-10 py-5 text-lg font-medium text-white bg-primary rounded-full overflow-hidden transition-all duration-300 hover:scale-105 animate-scale-in glow-primary"
          >
            <span className="relative z-10 flex items-center gap-3">
              Tap to Begin Our Story
              <span className="text-2xl animate-heartbeat">❤️</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-shimmer opacity-50" />
          </button>
        )}
      </div>

      {/* Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
    </section>
  )
}