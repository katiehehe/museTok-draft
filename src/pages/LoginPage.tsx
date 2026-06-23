import { type FormEvent, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Spinner } from '../components/ui/Spinner'
import { useAuth } from '../hooks/useAuth'
import {
  getAuthErrorMessage,
  signInWithEmail,
  signInWithGoogle,
  signUpWithEmail,
} from '../lib/auth'
import { isFirebaseConfigured } from '../lib/firebase'

type AuthMode = 'sign-in' | 'sign-up'

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { firebaseUser, loading } = useAuth()
  const [mode, setMode] = useState<AuthMode>('sign-in')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const redirectTo =
    (location.state as { from?: string } | null)?.from ?? '/profile'

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <Spinner />
      </div>
    )
  }

  if (firebaseUser) {
    return <Navigate replace to={redirectTo} />
  }

  async function handleEmailSubmit(event: FormEvent) {
    event.preventDefault()
    setSubmitting(true)
    setError(null)

    try {
      if (mode === 'sign-up') {
        await signUpWithEmail(email, password)
      } else {
        await signInWithEmail(email, password)
      }
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(getAuthErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  async function handleGoogleSignIn() {
    setSubmitting(true)
    setError(null)

    try {
      await signInWithGoogle()
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(getAuthErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  if (!isFirebaseConfigured()) {
    return (
      <section className="absolute inset-0 flex flex-col gap-4 overflow-y-auto p-4">
        <h1 className="text-xl font-semibold">Log in</h1>
        <p className="text-sm text-zinc-400">
          Configure Firebase in your <code className="text-zinc-300">.env</code> file first.
        </p>
        <Link to="/">
          <Button variant="secondary">Back to feed</Button>
        </Link>
      </section>
    )
  }

  return (
    <section className="absolute inset-0 flex flex-col gap-4 overflow-y-auto p-4">
      <header>
        <h1 className="text-xl font-semibold">
          {mode === 'sign-in' ? 'Log in' : 'Create account'}
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          MuseTok is for ages 13+. Sign in to upload and follow creators.
        </p>
      </header>

      <form className="flex flex-col gap-4" onSubmit={handleEmailSubmit}>
        <Input
          autoComplete="email"
          label="Email"
          onChange={(event) => setEmail(event.target.value)}
          required
          type="email"
          value={email}
        />
        <Input
          autoComplete={mode === 'sign-up' ? 'new-password' : 'current-password'}
          label="Password"
          minLength={6}
          onChange={(event) => setPassword(event.target.value)}
          required
          type="password"
          value={password}
        />

        {error && (
          <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300" role="alert">
            {error}
          </p>
        )}

        <Button disabled={submitting} type="submit">
          {submitting ? 'Please wait…' : mode === 'sign-in' ? 'Log in' : 'Sign up'}
        </Button>
      </form>

      <div className="relative py-2 text-center text-xs text-zinc-500">
        <span className="bg-zinc-950 px-2">or</span>
        <div className="absolute inset-x-0 top-1/2 -z-10 border-t border-zinc-800" />
      </div>

      <Button disabled={submitting} onClick={handleGoogleSignIn} type="button" variant="secondary">
        Continue with Google
      </Button>

      <p className="text-center text-sm text-zinc-400">
        {mode === 'sign-in' ? "Don't have an account?" : 'Already have an account?'}{' '}
        <button
          className="text-violet-400 hover:text-violet-300"
          onClick={() => {
            setMode(mode === 'sign-in' ? 'sign-up' : 'sign-in')
            setError(null)
          }}
          type="button"
        >
          {mode === 'sign-in' ? 'Sign up' : 'Log in'}
        </button>
      </p>
    </section>
  )
}
