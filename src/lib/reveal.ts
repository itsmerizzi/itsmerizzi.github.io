/** Props for a motion element that fades up the first time it scrolls into view. */
export function reveal(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '0px 0px -40px 0px' },
    transition: { duration: 0.55, delay, ease: 'easeOut' as const },
  }
}
