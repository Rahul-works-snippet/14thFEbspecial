'use client';
import { useState, useEffect } from 'react';

 import OpeningScene from'./components/OpeningScene';
 import CoincidenceScene from'./components/CoincidenceScene';
 import WhoYouAreScene from'./components/WhoYouAreScene';
 import TimeSlowsScene from'./components/TimeSlowsScene';
 import RealizationScene from'./components/RealizationScene';
 import BigQuestionScene from'./components/BigQuestionScene';
 import AcceptanceScene from'./components/AcceptanceScene';
 import AudioControls from'./components/AudioControls';
 import CursorTrail from'./components/CursorTrail';

export default function Homepage() {
  const [hasBegun, setHasBegun] = useState(false)
  const [hasAccepted, setHasAccepted] = useState(false)

  useEffect(() => {
    // Scroll reveal animation setup
    const reveals = document.querySelectorAll('.reveal')
    if (!reveals.length) return

    const observer = new IntersectionObserver(
      entries =>
        entries.forEach(e => e.isIntersecting && e.target.classList.add('active')),
      { threshold: 0.1 }
    )
    reveals.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [hasBegun])

  const handleBegin = () => {
    setHasBegun(true)
  }

  const handleAccept = () => {
    setHasAccepted(true)
  }

  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Opening Scene (Always visible first) */}
      {!hasBegun && <OpeningScene onBegin={handleBegin} />}

      {/* Story Scenes (After "Begin" is clicked) */}
      {hasBegun && !hasAccepted && (
        <>
          <CoincidenceScene />
          <WhoYouAreScene />
          <TimeSlowsScene />
          <RealizationScene />
          <BigQuestionScene onAccept={handleAccept} />
        </>
      )}

      {/* Acceptance Scene (After "YES" is clicked) */}
      {hasAccepted && <AcceptanceScene />}

      {/* Audio Controls (Always available) */}
      {hasBegun && <AudioControls />}

      {/* Cursor Trail Hearts (Always active) */}
      {hasBegun && <CursorTrail />}
    </main>
  )
}