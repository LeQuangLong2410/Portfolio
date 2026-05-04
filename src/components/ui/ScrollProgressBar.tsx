'use client'

import { useScrollProgress } from '@/hooks/useScrollProgress'

export function ScrollProgressBar() {
  const progress = useScrollProgress()

  return (
    <div
      className="fixed top-0 left-0 z-[60] h-0.5 transition-none"
      style={{
        width: `${progress}%`,
        background: 'linear-gradient(90deg, #22d3ee, #34d399)',
      }}
      aria-hidden="true"
    />
  )
}
