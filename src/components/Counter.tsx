import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { reduceMotion } from '../reduceMotion'

export function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const visible = useInView(ref, { once: true })
  const [shown, setShown] = useState(reduceMotion ? value : 0)

  useEffect(() => {
    if (!visible || reduceMotion) {
      return
    }

    let frame = 0
    const startTime = performance.now()

    function step(now: number) {
      const progress = Math.min((now - startTime) / 1200, 1)
      setShown(Math.round(value * (1 - Math.pow(1 - progress, 3))))
      if (progress < 1) {
        frame = requestAnimationFrame(step)
      }
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [visible, value])

  return <span ref={ref}>{shown}</span>
}
