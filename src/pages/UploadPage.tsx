import { ProtectedRoute } from '../components/auth/ProtectedRoute'
import { UploadForm } from '../components/upload/UploadForm'
import { useAuth } from '../hooks/useAuth'

function UploadContent() {
  const { profile } = useAuth()

  return (
    <section className="absolute inset-0 flex flex-col gap-4 overflow-y-auto p-4">
      <header>
        <h1 className="text-xl font-semibold">Upload</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Signed in as {profile?.displayName ?? 'your account'}.
        </p>
      </header>
      <UploadForm />
    </section>
  )
}

export function UploadPage() {
  return (
    <ProtectedRoute>
      <UploadContent />
    </ProtectedRoute>
  )
}
