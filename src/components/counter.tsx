import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { countText } from '@/lib/count'

export function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 1 })
  const reduce = useReducedMotion()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, 1, { duration: 1.6, ease: 'easeOut', onUpdate: setProgress })
    return () => controls.stop()
  }, [inView, reduce])

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">{countText(value, reduce ? 1 : progress)}</span>
      <span className="sr-only">{value}</span>
    </span>
  )
}
