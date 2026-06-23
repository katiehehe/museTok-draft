import { useQuery } from '@tanstack/react-query'
import { listComments } from '../../lib/social'

export function useComments(videoId: string | undefined) {
  return useQuery({
    queryKey: ['comments', videoId],
    queryFn: () => {
      if (!videoId) {
        throw new Error('Video ID is required.')
      }
      return listComments(videoId)
    },
    enabled: Boolean(videoId),
  })
}
