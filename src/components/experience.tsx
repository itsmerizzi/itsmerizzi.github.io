import { CalendarDays, ChevronRight, MapPin, Pill, ShoppingCart, Store, TrendingUp, type LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Photo } from '@/components/photo'
import { TechList } from '@/components/tech-list'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { jobs } from '@/content'

const icons: Record<string, LucideIcon> = { zerofila: ShoppingCart, clube: TrendingUp, eccosys: Store, hos: Pill }

export function Experience() {
  const [active, setActive] = useState(jobs[0].id)

  return (
    <Tabs value={active} onValueChange={setActive} className="gap-4">
      <TabsList
        aria-label="Company"
        className="grid w-full grid-cols-2 gap-1 p-1 group-data-[orientation=horizontal]/tabs:h-auto sm:grid-cols-4"
      >
        {jobs.map((job) => {
          const Icon = icons[job.id]
          return (
            <TabsTrigger key={job.id} value={job.id} className="group h-11 cursor-pointer">
              {active === job.id && (
                <motion.span
                  layoutId="tab-indicator"
                  layoutDependency={active}
                  data-tab-indicator
                  className="absolute inset-0 rounded-md bg-primary shadow-sm"
                  transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                />
              )}
              {/* Press effect on the label only: scaling the trigger would skew the indicator's measurement. */}
              <span
                className={`relative z-10 flex items-center gap-1.5 transition-[color,scale] duration-200 group-active:duration-0 motion-safe:group-active:scale-90 ${active === job.id ? 'text-primary-foreground' : ''}`}
              >
                <Icon aria-hidden="true" className="transition-[rotate] motion-safe:group-hover:-rotate-12" />
                {job.tab}
              </span>
            </TabsTrigger>
          )
        })}
      </TabsList>

      {jobs.map((job) => (
        <TabsContent key={job.id} value={job.id} className="rounded-xl focus-visible:ring-[3px] focus-visible:ring-ring">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <Card className="gap-4 px-5 sm:px-8">
              <div>
                <ul className="mb-4 flex flex-wrap items-center gap-3">
                  {job.logos.map((logo) => (
                    <li key={logo.name}>
                      <a
                        href={logo.url}
                        rel="noopener noreferrer"
                        className={`flex h-14 items-center justify-center overflow-hidden rounded-lg outline-none transition-[translate,box-shadow] duration-200 hover:shadow-md focus-visible:ring-[3px] focus-visible:ring-ring motion-safe:hover:-translate-y-0.5 ${logo.tile ? 'border bg-white px-3' : ''}`}
                      >
                        <img src={logo.src} width={logo.width} height={logo.height} alt={`${logo.name} website`} loading="lazy" />
                      </a>
                    </li>
                  ))}
                </ul>
                <h3 className="text-lg font-semibold">
                  Software Engineer ·{' '}
                  <a
                    href={job.logos[0].url}
                    rel="noopener noreferrer"
                    className="rounded-sm underline decoration-primary underline-offset-4 outline-none hover:text-primary focus-visible:ring-[3px] focus-visible:ring-ring"
                  >
                    {job.company}
                  </a>
                </h3>
                <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays aria-hidden="true" className="size-4" />
                    {job.period}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin aria-hidden="true" className="size-4" />
                    {job.place}
                  </span>
                </p>
              </div>
              <ul className="space-y-2 leading-relaxed">
                {job.points.map((point, i) => (
                  <motion.li
                    key={point}
                    className="flex gap-2"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.07 }}
                  >
                    <ChevronRight aria-hidden="true" className="mt-1.5 size-4 shrink-0 text-primary" />
                    <span>{point}</span>
                  </motion.li>
                ))}
              </ul>
              {job.note && <p className="rounded-lg bg-muted p-4 text-sm leading-relaxed text-muted-foreground">{job.note}</p>}
              {job.skills.length > 0 && <TechList label="Skills used" items={job.skills} />}
              {job.photo && (
                <motion.figure
                  className={`mx-auto w-full overflow-hidden rounded-xl border bg-card p-1.5 shadow-lg ${job.photo.height > job.photo.width ? 'max-w-md' : 'max-w-2xl'}`}
                  initial={{ opacity: 0, scale: 0.94, rotate: -1.5 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                >
                  <div className="group overflow-hidden rounded-lg">
                    <Photo
                      photo={job.photo}
                      sizes="(min-width: 768px) 660px, 90vw"
                      className="transition-[scale] duration-500 motion-safe:group-hover:scale-105"
                    />
                  </div>
                </motion.figure>
              )}
            </Card>
          </motion.div>
        </TabsContent>
      ))}
    </Tabs>
  )
}
