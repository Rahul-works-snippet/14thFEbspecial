'use client';
import { useEffect, useState } from 'react';

const roles = [
  { id: 'role1', text: 'My best friend', icon: '👯‍♀️', delay: 0 },
  { id: 'role2', text: 'My unpaid therapist', icon: '🧠', delay: 200 },
  { id: 'role3', text: 'My Ambition Partner', icon: '📚', delay: 400 },
  { id: 'role4', text: 'My social partner', icon: '🎉', delay: 600 },
  { id: 'role5', text: 'My safe place', icon: '🏡', delay: 800 },
  { id: 'role6', text: 'The calm after my chaotic days', icon: '🌙', delay: 1000 },
]

export default function WhoYouAreScene() {
  const [visibleRoles, setVisibleRoles] = useState<string[]>([])

  useEffect(() => {
    roles.forEach(role => {
      setTimeout(() => {
        setVisibleRoles(prev => [...prev, role.id])
      }, role.delay)
    })
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 overflow-hidden reveal">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />

      {/* Floating Hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={`heart-float-${i}`}
            className="absolute text-4xl opacity-20 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${6 + Math.random() * 4}s`,
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      {/* Floating Roses */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <div
            key={`rose-float-${i}`}
            className="absolute text-3xl opacity-15 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${8 + Math.random() * 4}s`,
            }}
          >
            🌹
          </div>
        ))}
      </div>

      {/* Floating Teddy Bears */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={`teddy-float-${i}`}
            className="absolute text-3xl opacity-15 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${10 + Math.random() * 4}s`,
            }}
          >
            🧸
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-serif text-white mb-16 leading-tight">
          Who You Are <span className="italic gradient-text">To Me</span>
        </h2>

        {/* Roles List */}
        <div className="space-y-8 mb-20">
          {roles.map(role => (
            <div
              key={role.id}
              className={`flex items-center justify-center gap-4 text-xl md:text-3xl font-light text-white transition-all duration-700 ${
                visibleRoles.includes(role.id)
                  ? 'opacity-100 translate-y-0' :'opacity-0 translate-y-10'
              }`}
            >
              <span className="text-4xl">{role.icon}</span>
              <span>{role.text}</span>
            </div>
          ))}
        </div>

        {/* Final Statement */}
        <p className="text-2xl md:text-4xl font-serif italic text-white leading-relaxed">
          "You became my <span className="gradient-text-gold font-bold">favorite part</span><br />
          of ordinary days."
        </p>
      </div>

      {/* Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
    </section>
  )
}