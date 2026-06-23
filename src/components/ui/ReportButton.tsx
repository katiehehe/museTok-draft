import { Button } from '../ui/Button'

interface ReportButtonProps {
  targetType: 'video' | 'user' | 'comment'
  targetId: string
}

// TODO Phase 2+: wire up reports collection and moderation queue.
export function ReportButton({ targetType, targetId }: ReportButtonProps) {
  return (
    <Button
      aria-label={`Report ${targetType}`}
      disabled
      title={`Report ${targetType} ${targetId} (coming soon)`}
      variant="ghost"
    >
      Report
    </Button>
  )
}
