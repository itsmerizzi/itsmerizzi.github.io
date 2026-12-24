import { ArrowUpRight, Bot, ChevronDown, CreditCard, ShieldAlert, type LucideIcon } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useId, useState } from 'react'
import { TechList } from '@/components/tech-list'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { github, type projects } from '@/content'

const icons: Record<string, LucideIcon> = {
  'payment-processing-platform': CreditCard,
  'fraud-stream': ShieldAlert,
  'agent-orchestration-system': Bot,
}

export function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  const id = useId()
  const Icon = icons[project.repo]

  return (
    <Card className="group/card gap-0 py-0 transition-[translate,border-color,box-shadow] duration-300 hover:border-primary hover:shadow-xl hover:shadow-primary/10 motion-safe:hover:-translate-y-1">
      {/* The button's ::after covers this block, so the whole card summary is clickable. */}
      <div className="group relative space-y-3 p-6">
        <span aria-hidden="true" className="inline-flex size-11 items-center justify-center rounded-lg bg-accent text-primary transition-[rotate,scale] duration-300 motion-safe:group-hover/card:scale-110 motion-safe:group-hover/card:-rotate-6">
          <Icon className="size-6" />
        </span>
        <h3 className="text-lg font-semibold">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={open ? id : undefined}
            onClick={() => setOpen(!open)}
            className="flex w-full cursor-pointer items-start justify-between gap-3 text-left outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-[3px] focus-visible:after:ring-ring"
          >
            {project.name}
            <ChevronDown
              aria-hidden="true"
              className={`mt-1 size-5 shrink-0 text-primary transition-transform duration-300 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
            />
          </button>
        </h3>
        <p className="text-muted-foreground">{project.tagline}</p>
        <TechList label="Stack" items={project.stack} />
        <p aria-hidden="true" className="text-sm font-medium text-primary">
          {open ? 'Hide details' : 'Show details'}
        </p>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.35, ease: 'easeInOut' }}
          >
            <div className="space-y-4 border-t p-6">
              <p className="leading-relaxed">{project.description}</p>
              <Button asChild variant="outline" className="group/button shadow-md">
                <a href={`${github}/${project.repo}`} rel="noopener noreferrer">
                  View on GitHub
                  <span className="sr-only">: {project.name}</span>
                  <ArrowUpRight aria-hidden="true" className="transition-transform motion-safe:group-hover/button:translate-x-0.5 motion-safe:group-hover/button:-translate-y-0.5" />
                </a>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  )
}
