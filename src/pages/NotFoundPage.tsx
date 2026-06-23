import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'

export function NotFoundPage() {
  return (
    <section className="flex h-full flex-col items-center justify-center gap-4 p-4 text-center">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="text-zinc-400">That route does not exist.</p>
      <Link to="/">
        <Button>Go to feed</Button>
      </Link>
    </section>
  )
}
