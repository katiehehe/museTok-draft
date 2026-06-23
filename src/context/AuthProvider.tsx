import { onAuthStateChanged, type User as FirebaseUser } from 'firebase/auth'
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getFirebaseAuth, isFirebaseConfigured } from '../lib/firebase'
import { identify, track } from '../lib/posthog'
import { ensureUserProfile } from '../lib/users'
import type { User } from '../types'
import { AuthContext } from './auth-context'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null)
  const [profile, setProfile] = useState<User | null>(null)
  const [loading, setLoading] = useState(isFirebaseConfigured)
  const [error, setError] = useState<string | null>(null)

  const loadProfile = useCallback(async (user: FirebaseUser) => {
    const userProfile = await ensureUserProfile(user.uid, {
      displayName: user.displayName ?? user.email?.split('@')[0] ?? 'MuseTok User',
      avatarUrl: user.photoURL,
    })
    setProfile(userProfile)
    identify(user.uid, { displayName: userProfile.displayName })
    track('user_signed_in')
  }, [])

  const refreshProfile = useCallback(async () => {
    if (!firebaseUser) {
      return
    }
    await loadProfile(firebaseUser)
  }, [firebaseUser, loadProfile])

  useEffect(() => {
    if (!isFirebaseConfigured()) {
      return
    }

    const auth = getFirebaseAuth()
    if (!auth) {
      return
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setLoading(true)
      setError(null)

      try {
        setFirebaseUser(user)
        if (user) {
          await loadProfile(user)
        } else {
          setProfile(null)
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load profile.')
        setProfile(null)
      } finally {
        setLoading(false)
      }
    })

    return unsubscribe
  }, [loadProfile])

  const value = useMemo(
    () => ({
      firebaseUser,
      profile,
      loading,
      error,
      refreshProfile,
    }),
    [firebaseUser, profile, loading, error, refreshProfile],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
