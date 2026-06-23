interface AvatarProps {
  displayName: string
  avatarUrl: string | null
  size?: 'sm' | 'md' | 'lg'
}

const sizeClasses = {
  sm: 'h-10 w-10 text-sm',
  md: 'h-16 w-16 text-lg',
  lg: 'h-24 w-24 text-2xl',
}

function getInitials(displayName: string): string {
  const parts = displayName.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) {
    return '?'
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase()
  }
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
}

export function Avatar({ displayName, avatarUrl, size = 'md' }: AvatarProps) {
  if (avatarUrl) {
    return (
      <img
        alt={`${displayName}'s avatar`}
        className={`${sizeClasses[size]} rounded-full object-cover`}
        src={avatarUrl}
      />
    )
  }

  return (
    <div
      aria-hidden
      className={`${sizeClasses[size]} flex items-center justify-center rounded-full bg-violet-600/30 font-semibold text-violet-200`}
    >
      {getInitials(displayName)}
    </div>
  )
}
