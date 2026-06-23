import { useMutation, useQueryClient } from '@tanstack/react-query'
import { addComment, toggleLike } from '../../lib/social'

export function useToggleLike() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ videoId, userId }: { videoId: string; userId: string }) =>
      toggleLike(videoId, userId),
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({ queryKey: ['videos'] })
      void queryClient.invalidateQueries({
        queryKey: ['liked', variables.videoId, variables.userId],
      })
    },
  })
}

export function useAddComment() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      videoId,
      authorId,
      authorDisplayName,
      text,
    }: {
      videoId: string
      authorId: string
      authorDisplayName: string
      text: string
    }) => addComment(videoId, authorId, authorDisplayName, text),
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({ queryKey: ['comments', variables.videoId] })
      void queryClient.invalidateQueries({ queryKey: ['videos'] })
    },
  })
}
