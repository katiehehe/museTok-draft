import { type FormEvent, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Avatar } from '../components/ui/Avatar'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Spinner } from '../components/ui/Spinner'
import { Textarea } from '../components/ui/Textarea'
import { useUpdateProfile } from '../hooks/mutations/useUpdateProfile'
import { useUser } from '../hooks/queries/useUser'
import { useVideos } from '../hooks/queries/useVideos'
import { useAuth } from '../hooks/useAuth'
import { signOut } from '../lib/auth'

export function ProfilePage() {
  const { userId: routeUserId } = useParams()
  const { firebaseUser, profile, loading: authLoading, refreshProfile } = useAuth()
  const isOwnProfile = !routeUserId || routeUserId === firebaseUser?.uid
  const viewedUserId = isOwnProfile ? firebaseUser?.uid : routeUserId

  const { data: user, isLoading: userLoading, error } = useUser(
    isOwnProfile ? undefined : viewedUserId,
  )
  const { data: userVideos } = useVideos(
    viewedUserId ? { creatorId: viewedUserId } : undefined,
  )

  const updateProfile = useUpdateProfile()
  const [editing, setEditing] = useState(false)
  const [displayName, setDisplayName] = useState('')
  const [bio, setBio] = useState('')
  const [saveError, setSaveError] = useState<string | null>(null)

  const displayedProfile = isOwnProfile ? profile : user

  function startEditing() {
    if (!profile) {
      return
    }
    setDisplayName(profile.displayName)
    setBio(profile.bio)
    setSaveError(null)
    setEditing(true)
  }

  if (authLoading) {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <Spinner />
      </div>
    )
  }

  if (isOwnProfile && !firebaseUser) {
    return <Navigate replace to="/login" />
  }

  if (!isOwnProfile && userLoading) {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <Spinner />
      </div>
    )
  }

  if (!isOwnProfile && error) {
    return (
      <section className="p-4">
        <p className="text-red-300">Could not load profile.</p>
      </section>
    )
  }

  if (!isOwnProfile && !user) {
    return (
      <section className="p-4">
        <h1 className="text-xl font-semibold">Profile not found</h1>
        <Link className="mt-4 inline-block text-violet-400" to="/">
          Back to feed
        </Link>
      </section>
    )
  }

  if (!displayedProfile) {
    return (
      <div className="flex h-full items-center justify-center p-8">
        <Spinner />
      </div>
    )
  }

  async function handleSave(event: FormEvent) {
    event.preventDefault()
    if (!firebaseUser) {
      return
    }

    setSaveError(null)

    try {
      await updateProfile.mutateAsync({
        userId: firebaseUser.uid,
        displayName,
        bio,
      })
      await refreshProfile()
      setEditing(false)
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Failed to save profile.')
    }
  }

  async function handleSignOut() {
    await signOut()
  }

  return (
    <section className="absolute inset-0 flex flex-col gap-6 overflow-y-auto p-4">
      <div className="flex items-start gap-4">
        <Avatar
          avatarUrl={displayedProfile.avatarUrl}
          displayName={displayedProfile.displayName}
          size="lg"
        />
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-xl font-semibold">{displayedProfile.displayName}</h1>
          <p className="mt-1 text-sm text-zinc-400">
            {displayedProfile.followerCount} follower{displayedProfile.followerCount === 1 ? '' : 's'}
          </p>
        </div>
      </div>

      {editing && isOwnProfile ? (
        <form className="flex flex-col gap-4" onSubmit={handleSave}>
          <Input
            label="Display name"
            maxLength={50}
            onChange={(event) => setDisplayName(event.target.value)}
            required
            value={displayName}
          />
          <Textarea
            label="Bio"
            maxLength={300}
            onChange={(event) => setBio(event.target.value)}
            placeholder="Share your musical journey, tips, or what you're learning…"
            value={bio}
          />
          {saveError && (
            <p className="text-sm text-red-300" role="alert">
              {saveError}
            </p>
          )}
          <div className="flex gap-2">
            <Button disabled={updateProfile.isPending} type="submit">
              {updateProfile.isPending ? 'Saving…' : 'Save'}
            </Button>
            <Button
              onClick={() => {
                setEditing(false)
                if (profile) {
                  setDisplayName(profile.displayName)
                  setBio(profile.bio)
                }
              }}
              type="button"
              variant="ghost"
            >
              Cancel
            </Button>
          </div>
        </form>
      ) : (
        <>
          <p className="whitespace-pre-wrap text-sm text-zinc-300">
            {displayedProfile.bio || (isOwnProfile ? 'Add a bio to tell others about your music.' : 'No bio yet.')}
          </p>

          {isOwnProfile && (
            <div className="flex flex-col gap-2">
              <Button onClick={startEditing} variant="secondary">
                Edit profile
              </Button>
              <Button onClick={handleSignOut} variant="ghost">
                Log out
              </Button>
            </div>
          )}
        </>
      )}

      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-medium text-zinc-400">Performances</h2>
        {userVideos?.length ? (
          userVideos.map((video) => (
            <Link
              key={video.id}
              className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 hover:border-violet-500/40"
              to="/"
            >
              <p className="font-medium">{video.title}</p>
              <p className="mt-1 text-sm text-zinc-500">
                {video.likeCount} likes · {video.commentCount} comments
              </p>
            </Link>
          ))
        ) : (
          <p className="text-sm text-zinc-500">No performances yet.</p>
        )}
      </div>
    </section>
  )
}
