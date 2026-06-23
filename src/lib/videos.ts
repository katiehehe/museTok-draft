import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  type DocumentData,
} from 'firebase/firestore'
import type {
  Difficulty,
  Instrument,
  Video,
  VideoSearchFilters,
  VocalRange,
} from '../types'
import { DEMO_PLAYBACK_ID } from './demo-video'
import { getFirestoreDb } from './firebase'

function docToVideo(id: string, data: DocumentData): Video {
  const createdAt = data.createdAt
  return {
    id,
    creatorId: String(data.creatorId ?? ''),
    creatorDisplayName:
      typeof data.creatorDisplayName === 'string' ? data.creatorDisplayName : 'Unknown',
    muxPlaybackId: String(data.muxPlaybackId ?? DEMO_PLAYBACK_ID),
    thumbnailUrl: typeof data.thumbnailUrl === 'string' ? data.thumbnailUrl : null,
    title: typeof data.title === 'string' ? data.title : '',
    description: typeof data.description === 'string' ? data.description : '',
    instrument: Array.isArray(data.instrument) ? (data.instrument as Instrument[]) : [],
    vocalRange: (data.vocalRange as VocalRange) ?? 'unspecified',
    difficulty: (data.difficulty as Difficulty) ?? 'beginner',
    song: typeof data.song === 'string' ? data.song : null,
    key: typeof data.key === 'string' ? data.key : null,
    likeCount: typeof data.likeCount === 'number' ? data.likeCount : 0,
    commentCount: typeof data.commentCount === 'number' ? data.commentCount : 0,
    createdAt:
      createdAt && typeof createdAt.toDate === 'function'
        ? createdAt.toDate().toISOString()
        : new Date().toISOString(),
  }
}

export interface CreateVideoInput {
  creatorId: string
  creatorDisplayName: string
  title: string
  description: string
  instrument: Instrument[]
  vocalRange: VocalRange
  difficulty: Difficulty
  song: string | null
  key: string | null
}

export async function createVideo(input: CreateVideoInput): Promise<string> {
  const db = getFirestoreDb()
  if (!db) {
    throw new Error('Firestore is not configured.')
  }

  const docRef = await addDoc(collection(db, 'videos'), {
    creatorId: input.creatorId,
    creatorDisplayName: input.creatorDisplayName,
    muxPlaybackId: DEMO_PLAYBACK_ID,
    thumbnailUrl: null,
    title: input.title.trim(),
    description: input.description.trim(),
    instrument: input.instrument,
    vocalRange: input.vocalRange,
    difficulty: input.difficulty,
    song: input.song?.trim() || null,
    key: input.key?.trim() || null,
    likeCount: 0,
    commentCount: 0,
    createdAt: serverTimestamp(),
  })

  return docRef.id
}

export async function listVideos(filters?: VideoSearchFilters): Promise<Video[]> {
  const db = getFirestoreDb()
  if (!db) {
    throw new Error('Firestore is not configured.')
  }

  const videosQuery = query(collection(db, 'videos'), orderBy('createdAt', 'desc'), limit(50))
  const snapshot = await getDocs(videosQuery)

  let videos = snapshot.docs.map((videoDoc) => docToVideo(videoDoc.id, videoDoc.data()))

  if (filters?.creatorId) {
    videos = videos.filter((video) => video.creatorId === filters.creatorId)
  }

  if (filters?.difficulty?.length) {
    videos = videos.filter((video) => filters.difficulty?.includes(video.difficulty))
  }

  if (filters?.vocalRange?.length) {
    videos = videos.filter((video) => filters.vocalRange?.includes(video.vocalRange))
  }

  if (filters?.instrument?.length) {
    videos = videos.filter((video) =>
      video.instrument.some((item) => filters.instrument?.includes(item)),
    )
  }

  if (filters?.song?.trim()) {
    const song = filters.song.trim().toLowerCase()
    videos = videos.filter((video) => video.song?.toLowerCase().includes(song))
  }

  if (filters?.query?.trim()) {
    const text = filters.query.trim().toLowerCase()
    videos = videos.filter(
      (video) =>
        video.title.toLowerCase().includes(text) ||
        video.description.toLowerCase().includes(text) ||
        video.creatorDisplayName.toLowerCase().includes(text) ||
        video.song?.toLowerCase().includes(text),
    )
  }

  return videos
}

export async function getVideoById(videoId: string): Promise<Video | null> {
  const db = getFirestoreDb()
  if (!db) {
    throw new Error('Firestore is not configured.')
  }

  const snap = await getDoc(doc(db, 'videos', videoId))
  if (!snap.exists()) {
    return null
  }

  return docToVideo(snap.id, snap.data())
}

export async function incrementVideoCommentCount(videoId: string): Promise<void> {
  const db = getFirestoreDb()
  if (!db) {
    throw new Error('Firestore is not configured.')
  }

  await updateDoc(doc(db, 'videos', videoId), {
    commentCount: increment(1),
  })
}

export async function incrementVideoLikeCount(videoId: string, delta: 1 | -1): Promise<void> {
  const db = getFirestoreDb()
  if (!db) {
    throw new Error('Firestore is not configured.')
  }

  await updateDoc(doc(db, 'videos', videoId), {
    likeCount: increment(delta),
  })
}
