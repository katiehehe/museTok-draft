import { type FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { DIFFICULTY_LEVELS, INSTRUMENTS, VOCAL_RANGES } from '../constants/taxonomy'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Spinner } from '../components/ui/Spinner'
import { useVideos } from '../hooks/queries/useVideos'
import type { Difficulty, Instrument, VocalRange } from '../types'

export function SearchPage() {
  const [query, setQuery] = useState('')
  const [song, setSong] = useState('')
  const [instrument, setInstrument] = useState<Instrument | ''>('')
  const [vocalRange, setVocalRange] = useState<VocalRange | ''>('')
  const [difficulty, setDifficulty] = useState<Difficulty | ''>('')
  const [submitted, setSubmitted] = useState(false)

  const filters = submitted
    ? {
        query: query || undefined,
        song: song || undefined,
        instrument: instrument ? [instrument] : undefined,
        vocalRange: vocalRange ? [vocalRange] : undefined,
        difficulty: difficulty ? [difficulty] : undefined,
      }
    : undefined

  const { data: videos, isLoading, isFetching } = useVideos(filters)

  function handleSearch(event: FormEvent) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="absolute inset-0 flex flex-col gap-4 overflow-y-auto p-4">
      <header>
        <h1 className="text-xl font-semibold">Search</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Filter performances by tags (free Firestore search for now).
        </p>
      </header>

      <form className="flex flex-col gap-3" onSubmit={handleSearch}>
        <Input label="Search" onChange={(e) => setQuery(e.target.value)} placeholder="Title, creator, description…" value={query} />
        <Input label="Song" onChange={(e) => setSong(e.target.value)} value={song} />

        <label className="flex flex-col gap-1.5 text-sm text-zinc-300">
          Instrument
          <select
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100"
            onChange={(e) => setInstrument(e.target.value as Instrument | '')}
            value={instrument}
          >
            <option value="">Any</option>
            {INSTRUMENTS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-sm text-zinc-300">
          Vocal range
          <select
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100"
            onChange={(e) => setVocalRange(e.target.value as VocalRange | '')}
            value={vocalRange}
          >
            <option value="">Any</option>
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
            onChange={(e) => setDifficulty(e.target.value as Difficulty | '')}
            value={difficulty}
          >
            <option value="">Any</option>
            {DIFFICULTY_LEVELS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <Button type="submit">Search</Button>
      </form>

      <div className="flex flex-col gap-3">
        {!submitted && <p className="text-sm text-zinc-500">Enter filters and tap Search.</p>}
        {submitted && (isLoading || isFetching) && (
          <div className="flex justify-center py-8">
            <Spinner />
          </div>
        )}
        {submitted && !isLoading && !isFetching && videos?.length === 0 && (
          <p className="text-sm text-zinc-500">No matches found.</p>
        )}
        {submitted &&
          videos?.map((video) => (
            <Link
              key={video.id}
              className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 hover:border-violet-500/40"
              to="/"
            >
              <p className="font-medium text-zinc-100">{video.title}</p>
              <p className="mt-1 text-sm text-zinc-400">@{video.creatorDisplayName}</p>
              {video.song && <p className="mt-1 text-sm text-zinc-500">{video.song}</p>}
            </Link>
          ))}
      </div>
    </section>
  )
}
