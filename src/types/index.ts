export type Instrument =
  | 'guitar'
  | 'keyboard'
  | 'voice-only'
  | 'ukulele'
  | 'other'

export type VocalRange = 'soprano' | 'alto' | 'tenor' | 'bass' | 'unspecified'

export type Difficulty = 'beginner' | 'intermediate' | 'advanced'

export type ReportReason =
  | 'spam'
  | 'harassment'
  | 'inappropriate'
  | 'copyright'
  | 'other'

export type ReportStatus = 'pending' | 'reviewed' | 'dismissed'

export interface User {
  id: string
  displayName: string
  bio: string
  avatarUrl: string | null
  followerCount: number
  createdAt: string
}

export interface Video {
  id: string
  creatorId: string
  creatorDisplayName: string
  muxPlaybackId: string
  thumbnailUrl: string | null
  title: string
  description: string
  instrument: Instrument[]
  vocalRange: VocalRange
  difficulty: Difficulty
  song: string | null
  key: string | null
  likeCount: number
  commentCount: number
  createdAt: string
}

export interface Comment {
  id: string
  videoId: string
  authorId: string
  authorDisplayName: string
  text: string
  createdAt: string
}

export interface Like {
  id: string
  videoId: string
  userId: string
  createdAt: string
}

export interface Follow {
  id: string
  followerId: string
  followedId: string
  createdAt: string
}

export interface Report {
  id: string
  reporterId: string
  targetType: 'video' | 'user' | 'comment'
  targetId: string
  reason: ReportReason
  details: string | null
  status: ReportStatus
  createdAt: string
}

export interface VideoSearchFilters {
  instrument?: Instrument[]
  vocalRange?: VocalRange[]
  difficulty?: Difficulty[]
  creatorId?: string
  song?: string
  query?: string
}
