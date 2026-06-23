import type { ReactNode } from 'react'
import { BottomNav } from './BottomNav'
import { ConfigBanner } from './ConfigBanner'

interface MobileShellProps {
  children: ReactNode
}

export function MobileShell({ children }: MobileShellProps) {
  return (
    <div className="flex h-dvh items-stretch justify-center bg-zinc-900">
      <div className="flex h-full w-full max-w-[430px] flex-col bg-zinc-950 text-zinc-100 shadow-2xl shadow-black/40">
        <ConfigBanner />
        <main className="relative min-h-0 flex-1">{children}</main>
        <BottomNav />
      </div>
    </div>
  )
}
