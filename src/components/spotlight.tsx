import { useEffect, useRef } from 'react'

export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const el = ref.current
      if (!el || e.pointerType !== 'mouse') return
      el.style.setProperty('--x', `${e.clientX}px`)
      el.style.setProperty('--y', `${e.clientY}px`)
      el.style.opacity = '1'
    }
    const leave = () => {
      if (ref.current) ref.current.style.opacity = '0'
    }
    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [])

  // Drawn above the page so it lights cards too; hidden on touch and with reduced motion.
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-spotlight
      className="spotlight pointer-events-none fixed inset-0 z-50 hidden opacity-0 transition-opacity duration-300 [@media(hover:hover)_and_(pointer:fine)_and_(prefers-reduced-motion:no-preference)]:block"
    />
  )
}
