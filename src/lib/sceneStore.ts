'use client'

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react'

export type Scene = 'home' | 'camp' | 'camel' | 'quad' | 'fourx4' | 'transfer' | 'tours'

interface SceneCtxType {
  scene: Scene
  setScene: (s: Scene) => void
}

const SceneContext = createContext<SceneCtxType>({
  scene: 'home',
  setScene: () => {},
})

export function SceneProvider({ children }: { children: ReactNode }) {
  const [scene, setSceneState] = useState<Scene>('home')
  const setScene = useCallback((s: Scene) => setSceneState(s), [])

  return (
    <SceneContext.Provider value={{ scene, setScene }}>
      {children}
    </SceneContext.Provider>
  )
}

export function useScene() {
  return useContext(SceneContext)
}

// Selector helper (matches usage pattern in components)
export function useSceneStore<T>(selector: (s: SceneCtxType) => T): T {
  return selector(useContext(SceneContext))
}
