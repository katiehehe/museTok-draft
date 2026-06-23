import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createVideo, type CreateVideoInput } from '../../lib/videos'

export function useCreateVideo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateVideoInput) => createVideo(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['videos'] })
    },
  })
}
