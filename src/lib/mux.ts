export interface MuxUploadUrlResponse {
  uploadUrl: string
  uploadId: string
}

// TODO: Wire up Mux direct upload via Cloud Function once credentials are added.
export async function createMuxDirectUpload(
  creatorId: string,
): Promise<MuxUploadUrlResponse> {
  void creatorId
  throw new Error('Mux upload is not configured yet. Add MUX credentials in Phase 3.')
}

export function getMuxPlaybackUrl(playbackId: string): string {
  return `https://stream.mux.com/${playbackId}.m3u8`
}

export function getMuxThumbnailUrl(playbackId: string): string {
  return `https://image.mux.com/${playbackId}/thumbnail.jpg`
}

export async function waitForMuxAssetReady(uploadId: string): Promise<string> {
  void uploadId
  throw new Error('Mux asset polling is not configured yet.')
}
