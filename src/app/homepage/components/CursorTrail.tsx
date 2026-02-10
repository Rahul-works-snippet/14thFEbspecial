'use client';
import { useEffect, useState } from 'react';

interface Heart {
  id: number
  x: number
  y: number
}

export default function CursorTrail() {
  const [hearts, setHearts] = useState<Heart[]>([])
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)

    let heartId = 0
    let lastTime = 0
    const throttleDelay = 100 // Create heart every 100ms

    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now()
      if (now - lastTime < throttleDelay) return
      lastTime = now

      const newHeart: Heart = {
        id: heartId++,
        x: e.clientX,
        y: e.clientY,
      }

      setHearts(prev => [...prev, newHeart])

      // Remove heart after animation
      setTimeout(() => {
        setHearts(prev => prev.filter(h => h.id !== newHeart.id))
      }, 2000)
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  if (!isMounted) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="absolute text-2xl animate-fade-in-up opacity-0"
          style={{
            left: heart.x - 12,
            top: heart.y - 12,
            animationDuration: '2s',
          }}
        >
          💖
        </div>
      ))}
    </div>
  )
}