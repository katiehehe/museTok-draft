import { Link } from 'react-router-dom'
import { VideoFeedItem } from '../components/video/VideoFeedItem'
import { Button } from '../components/ui/Button'
import { Spinner } from '../components/ui/Spinner'
import { useVideos } from '../hooks/queries/useVideos'

export function FeedPage() {
  const { data: videos, isLoading, error } = useVideos()

  if (isLoading) {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <Spinner />
      </div>
    )
  }

  if (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    return (
      <section className="absolute inset-0 flex flex-col gap-3 p-4">
        <p className="text-red-300">Could not load feed.</p>
        <p className="text-sm text-zinc-500">
          {message.includes('permission') || message.includes('Permission')
            ? 'Try deploying Firestore rules: firebase deploy --only firestore:rules'
            : message}
        </p>
      </section>
    )
  }

  if (!videos?.length) {
    return (
      <section className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
        <p className="text-zinc-400">No performances yet.</p>
        <p className="text-sm text-zinc-500">Upload one to start the feed.</p>
        <Link to="/upload">
          <Button>Upload</Button>
        </Link>
      </section>
    )
  }

  return (
    <section className="absolute inset-0 snap-y snap-mandatory overflow-y-auto overscroll-y-contain">
      {videos.map((video) => (
        <VideoFeedItem key={video.id} video={video} />
      ))}
    </section>
  )
}
