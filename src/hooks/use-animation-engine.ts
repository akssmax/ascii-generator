import { useState, useEffect, useRef } from "react"

export type Fps = 12 | 30 | 60

/**
 * Animation engine that ticks at the given fps and exposes elapsed time in seconds.
 * Use this to drive frame-accurate ASCII animations.
 */
export function useAnimationEngine(fps: Fps, paused = false): number {
  const [t, setT] = useState(0)
  const startRef = useRef(performance.now() / 1000)
  const intervalMs = 1000 / fps

  useEffect(() => {
    if (paused) return

    const id = setInterval(() => {
      const elapsed = performance.now() / 1000 - startRef.current
      setT(elapsed)
    }, intervalMs)

    return () => clearInterval(id)
  }, [fps, paused, intervalMs])

  return t
}
