'use client';
import { useEffect, useState } from 'react';

export default function AcceptanceScene() {
  const [showConfetti, setShowConfetti] = useState(false)
  const [showText1, setShowText1] = useState(false)
  const [showText2, setShowText2] = useState(false)
  const [showText3, setShowText3] = useState(false)

  useEffect(() => {
    setShowConfetti(true)

    const timer1 = setTimeout(() => setShowText1(true), 1000)
    const timer2 = setTimeout(() => setShowText2(true), 3000)
    const timer3 = setTimeout(() => setShowText3(true), 5000)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 overflow-hidden">
      {/* Bright Golden Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-primary/30 to-accent/30" />
      {/* Confetti */}
      {showConfetti && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(100)]?.map((_, i) => (
            <div
              key={`confetti-${i}`}
              className="absolute animate-confetti-fall"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-10%',
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{
                  backgroundColor: ['#ff6b9d', '#d4af37', '#c8a2e8', '#ffffff']?.[Math.floor(Math.random() * 4)],
                }}
              />
            </div>
          ))}
        </div>
      )}
      {/* Floating Hearts Explosion */}
      {showConfetti && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(50)]?.map((_, i) => (
            <div
              key={`heart-explosion-${i}`}
              className="absolute text-4xl animate-particle-float"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${5 + Math.random() * 5}s`,
              }}
            >
              ❤️
            </div>
          ))}
        </div>
      )}
      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {showText1 && (
          <p className="text-4xl md:text-6xl font-serif font-bold text-white mb-12 leading-tight animate-scale-in">
            Thanks for choosing me Baby❤️
          </p>
        )}

        {showText2 && (
          <p className="text-2xl md:text-4xl text-white font-light mb-16 leading-relaxed animate-fade-in-up">
            You just made my world<br />
            <span className="italic font-serif gradient-text-gold text-5xl md:text-6xl font-bold">
              infinitely brighter.
            </span>
          </p>
        )}

        {showText3 && (
          <div className="animate-fade-in space-y-8">
            <p className="text-3xl md:text-5xl font-serif italic gradient-text leading-tight">
              Happy Valentine's Day, Avika.
            </p>

            <p className="text-xl md:text-2xl font-handwritten text-muted-foreground leading-relaxed">
              — Someone who is incredibly grateful you exist.
            </p>
          </div>
        )}
      </div>
      {/* Multiple Intense Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-secondary/50 rounded-full blur-[200px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-primary/40 rounded-full blur-[150px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-accent/40 rounded-full blur-[150px] pointer-events-none animate-pulse" />
    </section>
  );
}