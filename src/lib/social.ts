import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
  type DocumentData,
} from 'firebase/firestore'
import type { Comment } from '../types'
import { getFirestoreDb } from './firebase'
import { incrementVideoCommentCount, incrementVideoLikeCount } from './videos'

function docToComment(id: string, data: DocumentData): Comment {
  const createdAt = data.createdAt
  return {
    id,
    videoId: String(data.videoId ?? ''),
    authorId: String(data.authorId ?? ''),
    authorDisplayName:
      typeof data.authorDisplayName === 'string' ? data.authorDisplayName : 'Unknown',
    text: typeof data.text === 'string' ? data.text : '',
    createdAt:
      createdAt && typeof createdAt.toDate === 'function'
        ? createdAt.toDate().toISOString()
        : new Date().toISOString(),
  }
}

export function getLikeDocId(videoId: string, userId: string): string {
  return `${videoId}_${userId}`
}

export async function listComments(videoId: string): Promise<Comment[]> {
  const db = getFirestoreDb()
  if (!db) {
    throw new Error('Firestore is not configured.')
  }

  const commentsQuery = query(collection(db, 'comments'), where('videoId', '==', videoId))
  const snapshot = await getDocs(commentsQuery)

  return snapshot.docs
    .map((commentDoc) => docToComment(commentDoc.id, commentDoc.data()))
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
}

export async function addComment(
  videoId: string,
  authorId: string,
  authorDisplayName: string,
  text: string,
): Promise<void> {
  const db = getFirestoreDb()
  if (!db) {
    throw new Error('Firestore is not configured.')
  }

  await addDoc(collection(db, 'comments'), {
    videoId,
    authorId,
    authorDisplayName,
    text: text.trim(),
    createdAt: serverTimestamp(),
  })

  await incrementVideoCommentCount(videoId)
}

export async function hasUserLikedVideo(videoId: string, userId: string): Promise<boolean> {
  const db = getFirestoreDb()
  if (!db) {
    throw new Error('Firestore is not configured.')
  }

  const snap = await getDoc(doc(db, 'likes', getLikeDocId(videoId, userId)))
  return snap.exists()
}

export async function toggleLike(
  videoId: string,
  userId: string,
): Promise<{ liked: boolean }> {
  const db = getFirestoreDb()
  if (!db) {
    throw new Error('Firestore is not configured.')
  }

  const likeRef = doc(db, 'likes', getLikeDocId(videoId, userId))
  const snap = await getDoc(likeRef)

  if (snap.exists()) {
    await deleteDoc(likeRef)
    await incrementVideoLikeCount(videoId, -1)
    return { liked: false }
  }

  await setDoc(likeRef, {
    videoId,
    userId,
    createdAt: serverTimestamp(),
  })
  await incrementVideoLikeCount(videoId, 1)
  return { liked: true }
}

export async function listUserLikes(userId: string, videoIds: string[]): Promise<Set<string>> {
  const db = getFirestoreDb()
  if (!db || videoIds.length === 0) {
    return new Set()
  }

  const liked = new Set<string>()
  await Promise.all(
    videoIds.map(async (videoId) => {
      if (await hasUserLikedVideo(videoId, userId)) {
        liked.add(videoId)
      }
    }),
  )
  return liked
}
