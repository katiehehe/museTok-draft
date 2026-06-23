import type { Difficulty, Instrument, VocalRange } from '../types'

export const INSTRUMENTS: { value: Instrument; label: string }[] = [
  { value: 'guitar', label: 'Guitar' },
  { value: 'keyboard', label: 'Keyboard' },
  { value: 'voice-only', label: 'Voice only' },
  { value: 'ukulele', label: 'Ukulele' },
  { value: 'other', label: 'Other' },
]

export const VOCAL_RANGES: { value: VocalRange; label: string }[] = [
  { value: 'soprano', label: 'Soprano' },
  { value: 'alto', label: 'Alto' },
  { value: 'tenor', label: 'Tenor' },
  { value: 'bass', label: 'Bass' },
  { value: 'unspecified', label: 'Unspecified' },
]

export const DIFFICULTY_LEVELS: { value: Difficulty; label: string }[] = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
]

export const REPORT_REASONS = [
  { value: 'spam' as const, label: 'Spam' },
  { value: 'harassment' as const, label: 'Harassment' },
  { value: 'inappropriate' as const, label: 'Inappropriate content' },
  { value: 'copyright' as const, label: 'Copyright' },
  { value: 'other' as const, label: 'Other' },
]
