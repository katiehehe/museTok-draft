import { type FormEvent, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { DIFFICULTY_LEVELS, INSTRUMENTS } from '../../constants/taxonomy'
import { useAddComment, useToggleLike } from '../../hooks/mutations/useSocial'
import { useAuth } from '../../hooks/useAuth'
import type { Instrument, Video } from '../../types'
import { DEMO_PLAYBACK_ID } from '../../lib/demo-video'
import { hasUserLikedVideo } from '../../lib/social'
import { ReportButton } from '../ui/ReportButton'
import { VideoPlayer } from './VideoPlayer'

interface VideoFeedItemProps {
  video: Video
}

function instrumentLabel(value: string): string {
  return INSTRUMENTS.find((item) => item.value === value)?.label ?? value
}

function difficultyLabel(value: string): string {
  return DIFFICULTY_LEVELS.find((item) => item.value === value)?.label ?? value
}

export function VideoFeedItem({ video }: VideoFeedItemProps) {
  const { firebaseUser, profile } = useAuth()
  const toggleLike = useToggleLike()
  const addComment = useAddComment()
  const [commentText, setCommentText] = useState('')
  const [showComments, setShowComments] = useState(false)
  const [shareMessage, setShareMessage] = useState<string | null>(null)

  const { data: liked = false, refetch: refetchLiked } = useQuery({
    queryKey: ['liked', video.id, firebaseUser?.uid],
    queryFn: () => {
      if (!firebaseUser) {
        return false
      }
      return hasUserLikedVideo(video.id, firebaseUser.uid)
    },
    enabled: Boolean(firebaseUser),
  })

  async function handleLike() {
    if (!firebaseUser) {
      return
    }
    await toggleLike.mutateAsync({ videoId: video.id, userId: firebaseUser.uid })
    void refetchLiked()
  }

  async function handleCommentSubmit(event: FormEvent) {
    event.preventDefault()
    if (!firebaseUser || !profile || !commentText.trim()) {
      return
    }

    await addComment.mutateAsync({
      videoId: video.id,
      authorId: firebaseUser.uid,
      authorDisplayName: profile.displayName,
      text: commentText,
    })
    setCommentText('')
  }

  async function handleShare() {
    const url = `${window.location.origin}/?video=${video.id}`
    try {
      if (navigator.share) {
        await navigator.share({ title: video.title, url })
      } else {
        await navigator.clipboard.writeText(url)
        setShareMessage('Link copied!')
        setTimeout(() => setShareMessage(null), 2000)
      }
    } catch {
      setShareMessage('Could not share')
      setTimeout(() => setShareMessage(null), 2000)
    }
  }

  return (
    <article className="relative h-full w-full shrink-0 snap-start snap-always bg-black">
      <VideoPlayer key={video.id} playbackId={video.muxPlaybackId} title={video.title} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 p-4 pb-2">
        <div className="pointer-events-auto flex items-end justify-between gap-3">
          <div className="min-w-0 flex-1">
            <Link className="font-semibold text-white hover:text-violet-300" to={`/profile/${video.creatorId}`}>
              @{video.creatorDisplayName}
            </Link>
            <h2 className="mt-1 text-lg font-semibold text-white">{video.title}</h2>
            {video.song && (
              <p className="mt-1 text-sm text-zinc-300">
                {video.song}
                {video.key ? ` · ${video.key}` : ''}
              </p>
            )}
            <p className="mt-2 line-clamp-2 text-sm text-zinc-300">{video.description}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {video.instrument.map((item: Instrument) => (
                <span
                  key={item}
                  className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-zinc-200"
                >
                  {instrumentLabel(item)}
                </span>
              ))}
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-zinc-200">
                {difficultyLabel(video.difficulty)}
              </span>
            </div>
            {video.muxPlaybackId === DEMO_PLAYBACK_ID && (
              <p className="mt-2 text-xs text-amber-300/90">Demo video — Mux upload coming later</p>
            )}
          </div>

          <div className="flex shrink-0 flex-col items-center gap-3">
            <button
              className={`flex flex-col items-center text-xs ${liked ? 'text-violet-400' : 'text-white'}`}
              disabled={!firebaseUser || toggleLike.isPending}
              onClick={handleLike}
              type="button"
            >
              <span className="text-2xl">{liked ? '♥' : '♡'}</span>
              <span>{video.likeCount}</span>
            </button>
            <button
              className="flex flex-col items-center text-xs text-white"
              onClick={() => setShowComments((value) => !value)}
              type="button"
            >
              <span className="text-2xl">💬</span>
              <span>{video.commentCount}</span>
            </button>
            <button
              className="flex flex-col items-center text-xs text-white"
              onClick={handleShare}
              type="button"
            >
              <span className="text-2xl">↗</span>
              <span>Share</span>
            </button>
            <ReportButton targetId={video.id} targetType="video" />
          </div>
        </div>

        {shareMessage && <p className="mt-2 text-xs text-violet-300">{shareMessage}</p>}

        {showComments && (
          <form className="mt-3 flex gap-2" onSubmit={handleCommentSubmit}>
            <input
              className="min-w-0 flex-1 rounded-lg border border-zinc-700 bg-zinc-900/90 px-3 py-2 text-sm text-white placeholder:text-zinc-500"
              disabled={!firebaseUser || addComment.isPending}
              onChange={(event) => setCommentText(event.target.value)}
              placeholder={firebaseUser ? 'Add a comment…' : 'Log in to comment'}
              value={commentText}
            />
            <button
              className="rounded-lg bg-violet-600 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
              disabled={!firebaseUser || addComment.isPending || !commentText.trim()}
              type="submit"
            >
              Post
            </button>
          </form>
        )}
      </div>
    </article>
  )
}
