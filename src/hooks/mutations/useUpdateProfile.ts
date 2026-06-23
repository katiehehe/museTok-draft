import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateUserProfile } from '../../lib/users'
import type { User } from '../../types'

interface UpdateProfileInput {
  userId: string
  displayName: string
  bio: string
}

export function useUpdateProfile() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ userId, displayName, bio }: UpdateProfileInput) =>
      updateUserProfile(userId, { displayName, bio }),
    onSuccess: (_data, variables) => {
      queryClient.setQueryData<User>(['user', variables.userId], (existing) =>
        existing
          ? { ...existing, displayName: variables.displayName, bio: variables.bio }
          : existing,
      )
      void queryClient.invalidateQueries({ queryKey: ['user', variables.userId] })
    },
  })
}
