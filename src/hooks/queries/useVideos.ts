import { useQuery } from '@tanstack/react-query'
import { listVideos } from '../../lib/videos'
import type { VideoSearchFilters } from '../../types'

export function useVideos(filters?: VideoSearchFilters) {
  return useQuery({
    queryKey: ['videos', filters ?? {}],
    queryFn: () => listVideos(filters),
  })
}
