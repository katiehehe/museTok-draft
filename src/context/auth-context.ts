import { createContext } from 'react'
import type { User as FirebaseUser } from 'firebase/auth'
import type { User } from '../types'

export interface AuthContextValue {
  firebaseUser: FirebaseUser | null
  profile: User | null
  loading: boolean
  error: string | null
  refreshProfile: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
