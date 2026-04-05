'use client'

import { useEffect, useState } from 'react'
import { useSceneStore } from '@/lib/sceneStore'

const LABELS: Record<string, string> = {
  home:     'Desert ✦',
  camp:     'Luxury Camp ✦',
  camel:    'Camel Trails ✦',
  quad:     'Dune Rush ✦',
  fourx4:   'Expedition ✦',
  transfer: 'Night Sky ✦',
  tours:    'Sahara Tours ✦',
}

export function ScenePill() {
  const scene = useSceneStore(s => s.scene)
  const [visible, setVisible] = useState(false)
  const [prev, setPrev]       = useState(scene)

  useEffect(() => {
    if (scene === prev) return
    setPrev(scene)
    setVisible(true)
    const t = setTimeout(() => setVisible(false), 2600)
    return () => clearTimeout(t)
  }, [scene, prev])

  return (
    <div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[200] pointer-events-none transition-all duration-500"
      style={{ opacity: visible ? 1 : 0, transform: `translateX(-50%) translateY(${visible ? 0 : 8}px)` }}
    >
      <div
        className="flex items-center gap-2 px-4 py-2 text-[10px] tracking-[0.24em] uppercase text-[#c8922a] border border-[#c8922a]/20"
        style={{ background: 'rgba(12,8,4,0.8)', backdropFilter: 'blur(16px)' }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full bg-[#c8922a]"
          style={{ animation: 'pulse-gold 1.4s ease-in-out infinite' }}
        />
        {LABELS[scene] ?? 'Desert'}
      </div>
    </div>
  )
}
