'use client'

import { SceneProvider } from '@/lib/sceneStore'
import { DynamicBackground } from '@/components/ui/DynamicBackground'
import { Cursor } from '@/components/ui/Cursor'
import { ScenePill } from '@/components/ui/ScenePill'
import type { ReactNode } from 'react'

export function ClientShell({ children }: { children: ReactNode }) {
  return (
    <SceneProvider>
      <DynamicBackground />
      <Cursor />
      <ScenePill />
      {children}
    </SceneProvider>
  )
}
