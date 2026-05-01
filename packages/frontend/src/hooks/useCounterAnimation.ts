import { useEffect, useRef, useState } from 'react'

export function useCounterAnimation(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0)
  const animRef = useRef<number>()

  useEffect(() => {
    if (!start) return

    const startTime = performance.now()
    const startValue = 0

    function step(now: number) {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(startValue + (target - startValue) * eased))

      if (progress < 1) {
        animRef.current = requestAnimationFrame(step)
      } else {
        setCount(target)
      }
    }

    animRef.current = requestAnimationFrame(step)
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current)
    }
  }, [target, duration, start])

  return count
}
