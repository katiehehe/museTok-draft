import { type FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  DIFFICULTY_LEVELS,
  INSTRUMENTS,
  VOCAL_RANGES,
} from '../../constants/taxonomy'
import { useCreateVideo } from '../../hooks/mutations/useCreateVideo'
import { useAuth } from '../../hooks/useAuth'
import type { Difficulty, Instrument, VocalRange } from '../../types'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Textarea } from '../ui/Textarea'

export function UploadForm() {
  const navigate = useNavigate()
  const { firebaseUser, profile } = useAuth()
  const createVideo = useCreateVideo()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [song, setSong] = useState('')
  const [key, setKey] = useState('')
  const [instrument, setInstrument] = useState<Instrument[]>(['guitar'])
  const [vocalRange, setVocalRange] = useState<VocalRange>('unspecified')
  const [difficulty, setDifficulty] = useState<Difficulty>('beginner')
  const [error, setError] = useState<string | null>(null)

  function toggleInstrument(value: Instrument) {
    setInstrument((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    )
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!firebaseUser || !profile) {
      return
    }

    if (instrument.length === 0) {
      setError('Pick at least one instrument.')
      return
    }

    setError(null)

    try {
      await createVideo.mutateAsync({
        creatorId: firebaseUser.uid,
        creatorDisplayName: profile.displayName,
        title,
        description,
        instrument,
        vocalRange,
        difficulty,
        song: song || null,
        key: key || null,
      })
      navigate('/')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to publish.')
    }
  }

  return (
    <form className="flex flex-col gap-4 pb-8" onSubmit={handleSubmit}>
      <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-sm text-amber-100">
        Free mode: metadata is saved to Firestore with a demo video. Real uploads come with Mux later.
      </div>

      <Input label="Title" onChange={(e) => setTitle(e.target.value)} required value={title} />
      <Textarea
        label="Description"
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Tips, struggles, how you learned this song…"
        required
        value={description}
      />
      <Input label="Song (optional)" onChange={(e) => setSong(e.target.value)} value={song} />
      <Input label="Key (optional)" onChange={(e) => setKey(e.target.value)} placeholder="e.g. C major" value={key} />

      <fieldset className="flex flex-col gap-2">
        <legend className="text-sm text-zinc-300">Instrument(s)</legend>
        <div className="flex flex-wrap gap-2">
          {INSTRUMENTS.map((item) => (
            <button
              key={item.value}
              className={`rounded-full px-3 py-1 text-sm ${
                instrument.includes(item.value)
                  ? 'bg-violet-600 text-white'
                  : 'bg-zinc-800 text-zinc-300'
              }`}
              onClick={() => toggleInstrument(item.value)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="flex flex-col gap-1.5 text-sm text-zinc-300">
        Vocal range
        <select
          className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100"
          onChange={(e) => setVocalRange(e.target.value as VocalRange)}
          value={vocalRange}
        >
          {VOCAL_RANGES.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5 text-sm text-zinc-300">
        Difficulty
        <select
          className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100"
          onChange={(e) => setDifficulty(e.target.value as Difficulty)}
          value={difficulty}
        >
          {DIFFICULTY_LEVELS.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </label>

      {error && (
        <p className="text-sm text-red-300" role="alert">
          {error}
        </p>
      )}

      <Button disabled={createVideo.isPending} type="submit">
        {createVideo.isPending ? 'Publishing…' : 'Publish performance'}
      </Button>
    </form>
  )
}
