import { useEffect, useRef, useState } from 'react'
import { getPlaybackUrl, isDemoPlayback } from '../../lib/demo-video'

interface VideoPlayerProps {
  playbackId: string
  title: string
}

export function VideoPlayer({ playbackId, title }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  const src = getPlaybackUrl(playbackId)
  const isDemo = isDemoPlayback(playbackId)

  useEffect(() => {
    const video = videoRef.current
    if (!video) {
      return
    }

    void video
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false))
  }, [src])

  function togglePlayback() {
    const video = videoRef.current
    if (!video || error) {
      return
    }

    if (video.paused) {
      void video.play().then(() => setPlaying(true))
    } else {
      video.pause()
      setPlaying(false)
    }
  }

  return (
    <div className="absolute inset-0 bg-zinc-900">
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        loop
        muted
        playsInline
        preload="auto"
        src={src}
        title={title}
        onError={() => setError(true)}
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
      />

      {!playing && !error && (
        <button
          aria-label="Play video"
          className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-black/30"
          onClick={togglePlayback}
          type="button"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-2xl text-black shadow-lg">
            ▶
          </span>
          <span className="text-sm font-medium text-white">
            {isDemo ? 'Tap to play demo' : 'Tap to play'}
          </span>
        </button>
      )}

      {playing && (
        <button
          aria-label="Pause video"
          className="absolute inset-0 z-10"
          onClick={togglePlayback}
          type="button"
        />
      )}

      {error && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-zinc-900 p-4 text-center">
          <p className="text-sm text-zinc-400">Video could not load.</p>
          {isDemo && (
            <p className="text-xs text-zinc-500">Demo clip unavailable — metadata still saved.</p>
          )}
        </div>
      )}
    </div>
  )
}
