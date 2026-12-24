import { ChevronDown, Trophy } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useId, useState } from 'react'
import { Photo } from '@/components/photo'
import { Card } from '@/components/ui/card'

const photo = {
  name: 'award',
  widths: [480, 960],
  width: 960,
  height: 1280,
  alt: 'Augusto holding the award gift bag between two colleagues, in front of a screen announcing him as Clubista de Valor, March 2026',
}

export function AwardCard({ className }: { className?: string }) {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  const id = useId()

  return (
    <Card className={`gap-0 py-0 ${className}`}>
      {/* The button's ::after covers this block, so the whole card summary is clickable. */}
      <div className="relative flex items-center gap-4 p-6">
        <span className="relative shrink-0">
          <img
            src="/photos/award-thumb.webp"
            width={64}
            height={64}
            alt="Augusto at the award ceremony"
            className="size-16 rounded-lg object-cover transition-[scale] duration-300 motion-safe:group-hover:scale-105"
          />
          <motion.span
            aria-hidden="true"
            className="absolute -right-2 -bottom-2 inline-flex size-8 items-center justify-center rounded-full bg-amber-300 text-amber-950 shadow-md"
            initial={{ rotate: 0, scale: 0.6 }}
            whileInView={{ rotate: [0, -14, 12, -8, 0], scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.4 }}
          >
            <Trophy className="size-4" />
          </motion.span>
        </span>
        <div className="text-muted-foreground">
          <h3 className="text-xl font-bold text-foreground">
            <button
              type="button"
              aria-expanded={open}
              aria-controls={open ? id : undefined}
              onClick={() => setOpen(!open)}
              className="cursor-pointer text-left outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-[3px] focus-visible:after:ring-ring"
            >
              Clubista de Valor
            </button>
          </h3>
          <p>Top performer among 300+ staff, March 2026</p>
          <p aria-hidden="true" className="mt-1 flex items-center gap-1 text-sm font-medium text-primary">
            {open ? 'Hide photo' : 'See the photo'}
            <ChevronDown className={`size-4 transition-transform duration-300 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} />
          </p>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.45, ease: 'easeInOut' }}
          >
            <div className="px-6 pb-6">
              <Photo photo={photo} sizes="(min-width: 640px) 280px, 90vw" className="rounded-lg border" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  )
}
