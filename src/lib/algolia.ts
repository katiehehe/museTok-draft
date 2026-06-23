import type { Video, VideoSearchFilters } from '../types'

export interface AlgoliaSearchResult {
  hits: Video[]
  nbHits: number
}

// TODO: Initialize Algolia client once VITE_ALGOLIA_* env vars are added (Phase 5).
export function isAlgoliaConfigured(): boolean {
  const appId = import.meta.env.VITE_ALGOLIA_APP_ID
  const searchKey = import.meta.env.VITE_ALGOLIA_SEARCH_KEY
  return typeof appId === 'string' && appId.length > 0 &&
    typeof searchKey === 'string' && searchKey.length > 0
}

export async function searchVideos(
  filters: VideoSearchFilters,
): Promise<AlgoliaSearchResult> {
  void filters
  return { hits: [], nbHits: 0 }
}

export async function browseByTag(tag: string): Promise<Video[]> {
  void tag
  return []
}
