import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
  type DocumentData,
} from 'firebase/firestore'
import type { User } from '../types'
import { getFirestoreDb } from './firebase'

function docToUser(id: string, data: DocumentData): User {
  const createdAt = data.createdAt
  return {
    id,
    displayName: typeof data.displayName === 'string' ? data.displayName : '',
    bio: typeof data.bio === 'string' ? data.bio : '',
    avatarUrl: typeof data.avatarUrl === 'string' ? data.avatarUrl : null,
    followerCount: typeof data.followerCount === 'number' ? data.followerCount : 0,
    createdAt:
      createdAt && typeof createdAt.toDate === 'function'
        ? createdAt.toDate().toISOString()
        : new Date().toISOString(),
  }
}

export async function getUserById(userId: string): Promise<User | null> {
  const db = getFirestoreDb()
  if (!db) {
    throw new Error('Firestore is not configured.')
  }

  const snap = await getDoc(doc(db, 'users', userId))
  if (!snap.exists()) {
    return null
  }

  return docToUser(snap.id, snap.data())
}

export async function ensureUserProfile(
  uid: string,
  defaults: { displayName: string; avatarUrl: string | null },
): Promise<User> {
  const db = getFirestoreDb()
  if (!db) {
    throw new Error('Firestore is not configured.')
  }

  const ref = doc(db, 'users', uid)
  const snap = await getDoc(ref)

  if (snap.exists()) {
    return docToUser(snap.id, snap.data())
  }

  const profile = {
    displayName: defaults.displayName.trim() || 'MuseTok User',
    bio: '',
    avatarUrl: defaults.avatarUrl,
    followerCount: 0,
    createdAt: serverTimestamp(),
  }

  await setDoc(ref, profile)

  return {
    id: uid,
    displayName: profile.displayName,
    bio: profile.bio,
    avatarUrl: profile.avatarUrl,
    followerCount: profile.followerCount,
    createdAt: new Date().toISOString(),
  }
}

export async function updateUserProfile(
  userId: string,
  updates: Pick<User, 'displayName' | 'bio'>,
): Promise<void> {
  const db = getFirestoreDb()
  if (!db) {
    throw new Error('Firestore is not configured.')
  }

  await updateDoc(doc(db, 'users', userId), {
    displayName: updates.displayName.trim(),
    bio: updates.bio.trim(),
  })
}
