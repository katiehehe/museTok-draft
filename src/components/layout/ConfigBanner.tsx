import { getMissingFirebaseEnvKeys, isFirebaseConfigured } from '../../lib/firebase'

export function ConfigBanner() {
  if (isFirebaseConfigured()) {
    return null
  }

  const missingKeys = getMissingFirebaseEnvKeys()

  return (
    <div className="border-b border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
      <p className="font-medium">Firebase is not configured yet.</p>
      <p className="mt-1 text-amber-100/80">
        Copy <code className="rounded bg-black/20 px-1">.env.example</code> to{' '}
        <code className="rounded bg-black/20 px-1">.env</code> and add your Firebase web app keys.
      </p>
      {missingKeys.length > 0 && (
        <p className="mt-2 text-xs text-amber-100/70">
          Missing: {missingKeys.join(', ')}
        </p>
      )}
    </div>
  )
}
