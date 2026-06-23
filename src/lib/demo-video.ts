/** Placeholder playback id until Mux is wired up (Phase 3 paid). */
export const DEMO_PLAYBACK_ID = 'demo'

/** Local demo clip bundled in /public — works offline and without external CDN. */
export const DEMO_VIDEO_URL = '/demo-video.mp4'

export function isDemoPlayback(playbackId: string): boolean {
  return playbackId === DEMO_PLAYBACK_ID
}

export function getPlaybackUrl(playbackId: string): string {
  if (isDemoPlayback(playbackId)) {
    return DEMO_VIDEO_URL
  }
  return `https://stream.mux.com/${playbackId}.m3u8`
}

export function getThumbnailUrl(playbackId: string, thumbnailUrl: string | null): string | null {
  if (thumbnailUrl) {
    return thumbnailUrl
  }
  if (isDemoPlayback(playbackId)) {
    return null
  }
  return `https://image.mux.com/${playbackId}/thumbnail.jpg`
}
