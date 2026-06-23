import { useQuery } from '@tanstack/react-query'
import { getUserById } from '../../lib/users'

export function useUser(userId: string | undefined) {
  return useQuery({
    queryKey: ['user', userId],
    queryFn: () => {
      if (!userId) {
        throw new Error('User ID is required.')
      }
      return getUserById(userId)
    },
    enabled: Boolean(userId),
  })
}
