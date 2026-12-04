import React, { useState, useRef, useEffect } from 'react'
import { Play, Pause, Volume2, VolumeX, Maximize } from 'lucide-react'

export default function CinematicVideoPlayer({
  video,
  propertyTitle,
  posterImage
}) {
  const prefersReducedMotion = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion)
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion && videoRef.current) {
      videoRef.current.pause()
      setIsPlaying(false)
    }
  }, [prefersReducedMotion])

  if (!video) return null

  const togglePlay = () => {
    if (!videoRef.current) return
    if (isPlaying) {
      videoRef.current.pause()
      setIsPlaying(false)
    } else {
      videoRef.current.play()
      setIsPlaying(true)
    }
  }

  const toggleMute = () => {
    if (!videoRef.current) return
    videoRef.current.muted = !isMuted
    setIsMuted(!isMuted)
  }

  const toggleFullscreen = () => {
    if (!videoRef.current) return
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen()
    }
  }

  return (
    <figure className="border border-ink-2 bg-ink text-paper">
      <div className="relative aspect-video w-full bg-ink">
        <video
          ref={videoRef}
          src={video.videoUrl}
          poster={posterImage}
          autoPlay={!prefersReducedMotion}
          loop
          muted={isMuted}
          playsInline
          className="w-full h-full object-cover cursor-pointer"
          onClick={togglePlay}
        />

        {!isPlaying && (
          <div
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-ink/50 cursor-pointer"
          >
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); togglePlay() }}
              className="w-14 h-14 bg-paper text-ink border border-ink flex items-center justify-center transition-colors hover:bg-paper-2 motion-reduce:transition-none"
              aria-label="Play architectural film"
            >
              <Play className="w-6 h-6 fill-current" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <figcaption className="p-4 border-t border-ink-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-3">
            <span className="font-medium text-paper truncate">
              {video.title || propertyTitle}
            </span>
            <span className="font-outlier text-xs text-paper-3 num shrink-0">
              {video.duration || '0:45'}
            </span>
          </div>
          <p className="text-xs text-paper-3">
            {video.description || 'Architectural camera trajectory for residence exploration.'}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={togglePlay}
            className="min-w-[44px] min-h-[44px] px-3 border border-paper-3 text-paper hover:bg-ink-2 inline-flex items-center justify-center gap-1.5 text-xs transition-colors"
            aria-label={isPlaying ? 'Pause film' : 'Play film'}
          >
            {isPlaying ? <Pause className="w-4 h-4" aria-hidden="true" /> : <Play className="w-4 h-4" aria-hidden="true" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={toggleMute}
            className="min-w-[44px] min-h-[44px] border border-paper-3 text-paper hover:bg-ink-2 inline-flex items-center justify-center transition-colors"
            aria-label={isMuted ? 'Unmute film' : 'Mute film'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" aria-hidden="true" /> : <Volume2 className="w-4 h-4" aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="min-w-[44px] min-h-[44px] border border-paper-3 text-paper hover:bg-ink-2 inline-flex items-center justify-center transition-colors"
            aria-label="Fullscreen film"
          >
            <Maximize className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </figcaption>
    </figure>
  )
}
