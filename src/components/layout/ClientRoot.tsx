"use client"

import { CustomCursor } from '@/components/ui/CustomCursor'

import { ScrollProgressBar } from '@/components/ui/ScrollProgressBar'

export function ClientRoot({ children }: { children: React.ReactNode }) {
  return (
    <>

      <ScrollProgressBar />
      <CustomCursor />
      <div className="scan-line" aria-hidden="true" />
      {children}
    </>
  )
}
