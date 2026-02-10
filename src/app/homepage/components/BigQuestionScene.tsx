'use client';
import { useState, useEffect } from 'react';

interface BigQuestionSceneProps {
  onAccept: () => void
}

export default function BigQuestionScene({ onAccept }: BigQuestionSceneProps) {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [noAttempts, setNoAttempts] = useState(0)
  const [showTeasing, setShowTeasing] = useState(false)

  const handleNoHover = () => {
    const newX = Math.random() * 60 - 30
    const newY = Math.random() * 60 - 30
    setNoButtonPosition({ x: newX, y: newY })
    setNoAttempts(prev => prev + 1)

    if (noAttempts >= 3) {
      setShowTeasing(true)
      setTimeout(() => setShowTeasing(false), 3000)
    }
  }

  useEffect(() => {
    // Increase particle density
    const particles = document.querySelectorAll('.question-particle')
    particles.forEach(particle => {
      const element = particle as HTMLElement
      element.style.animationDuration = `${3 + Math.random() * 2}s`
    })
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 overflow-hidden reveal">
      {/* Bright Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-accent/20 to-background" />

      {/* Intense Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={`question-particle-${i}`}
            className="question-particle absolute w-2 h-2 bg-primary/50 rounded-full animate-particle-float"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Floating Hearts (More) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={`question-heart-${i}`}
            className="absolute text-4xl animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
              opacity: Math.random() * 0.5 + 0.3,
            }}
          >
            💝
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-8 leading-tight animate-pulse-glow">
          Avika…
        </h2>

        <p className="text-3xl md:text-5xl lg:text-6xl font-serif italic gradient-text mb-20 leading-tight">
          Will you be my Valentine?
        </p>

        {/* Buttons */}
        <div className="flex items-center justify-center gap-8 mb-12">
          {/* YES Button */}
          <button
            onClick={onAccept}
            className="group relative px-12 py-6 text-2xl font-bold text-white bg-primary rounded-full overflow-hidden transition-all duration-300 hover:scale-110 glow-primary"
          >
            <span className="relative z-10 flex items-center gap-3">
              YES
              <span className="text-3xl animate-heartbeat">❤️</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-shimmer opacity-50" />
          </button>

          {/* NO Button (Escapes) */}
          <button
            onMouseEnter={handleNoHover}
            onTouchStart={handleNoHover}
            className="relative px-12 py-6 text-2xl font-bold text-white bg-muted/50 rounded-full border-2 border-border transition-all duration-300"
            style={{
              transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
            }}
          >
            NO 🙈
          </button>
        </div>

        {/* Teasing Message */}
        {showTeasing && (
          <p className="text-lg md:text-xl text-primary font-medium animate-fade-in italic">
            "Your finger seems confused,… maybe it wants YES ,  coz you cant say NO😄"
          </p>
        )}
      </div>

      {/* Multiple Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/40 rounded-full blur-[150px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/30 rounded-full blur-[150px] pointer-events-none animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[200px] pointer-events-none" />
    </section>
  )
}