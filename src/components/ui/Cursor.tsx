'use client'

import { useEffect, useRef } from 'react'

export function Cursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0

    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY }
    window.addEventListener('mousemove', onMove, { passive: true })

    let raf: number
    const animate = () => {
      if (dotRef.current)  dotRef.current.style.transform  = `translate(${mx - 5}px, ${my - 5}px)`
      rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12
      if (ringRef.current) ringRef.current.style.transform = `translate(${rx - 17}px, ${ry - 17}px)`
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="fixed top-0 left-0 z-[9999] w-2.5 h-2.5 rounded-full pointer-events-none"
        style={{
          background: '#c8922a',
          mixBlendMode: 'difference',
          willChange: 'transform',
          transition: 'width 0.3s, height 0.3s',
        }}
      />
      <div
        ref={ringRef}
        aria-hidden
        className="fixed top-0 left-0 z-[9998] w-[34px] h-[34px] rounded-full pointer-events-none"
        style={{
          border: '1px solid rgba(200,146,42,0.45)',
          willChange: 'transform',
        }}
      />
    </>
  )
}
