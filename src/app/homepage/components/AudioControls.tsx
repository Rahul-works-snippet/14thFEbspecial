'use client';
import { useState, useRef, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

export default function AudioControls() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const toggleAudio = async () => {
    if (!audioRef?.current) return

    try {
      if (isPlaying) {
        audioRef?.current?.pause()
        setIsPlaying(false)
      } else {
        // Attempt to play - this handles browser autoplay restrictions
        await audioRef?.current?.play()
        setIsPlaying(true)
        setError(null)
      }
    } catch (err) {
      console.error('Audio playback failed:', err)
      setError('Unable to play audio. Please check if the file exists.')
      setIsPlaying(false)
    }
  }

  const handleAudioError = () => {
    setError('Audio file not found. Please add tum_hi_ho_piano.mp3 to public/assets/audio/')
    setIsPlaying(false)
  }

  if (!isMounted) return null

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <button
        onClick={toggleAudio}
        className="group relative w-14 h-14 rounded-full glass-strong border-2 border-border hover:border-primary/50 transition-all duration-300 flex items-center justify-center hover:scale-110 glow-pink"
        aria-label={isPlaying ? 'Mute music' : 'Play music'}
      >
        <Icon
          name={isPlaying ? 'SpeakerWaveIcon' : 'SpeakerXMarkIcon'}
          size={24}
          className="text-white group-hover:text-primary transition-colors"
        />

        {/* Pulse Ring */}
        {isPlaying && (
          <div className="absolute inset-0 rounded-full border-2 border-primary animate-ping opacity-50" />
        )}
      </button>

      {/* Error Message */}
      {error && (
        <div className="absolute bottom-16 right-0 w-64 p-3 rounded-lg glass-strong border border-red-500/50 text-xs text-red-300">
          {error}
        </div>
      )}

      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        loop
        preload="auto"
        onError={handleAudioError}
      >
        <source src="/assets/audio/tum_hi_ho_piano.mp3" type="audio/mpeg" />
      </audio>
    </div>
  )
}