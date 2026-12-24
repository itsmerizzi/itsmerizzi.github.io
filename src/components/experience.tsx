import { motion } from 'motion/react'
import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { jobs } from '@/content'

export function Experience() {
  const [active, setActive] = useState(jobs[0].id)

  return (
    <Tabs value={active} onValueChange={setActive} className="gap-4">
      <TabsList
        aria-label="Company"
        className="grid w-full grid-cols-2 gap-1 p-1 group-data-[orientation=horizontal]/tabs:h-auto sm:grid-cols-4"
      >
        {jobs.map((job) => (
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
              className={`relative z-10 transition-[color,scale] duration-200 group-active:duration-0 motion-safe:group-active:scale-90 ${active === job.id ? 'text-primary-foreground' : ''}`}
            >
              {job.tab}
            </span>
          </TabsTrigger>
        ))}
      </TabsList>

      {jobs.map((job) => (
        <TabsContent key={job.id} value={job.id} className="rounded-xl focus-visible:ring-[3px] focus-visible:ring-ring">
          <Card className="gap-4 px-5 sm:px-8">
            <div>
              <h3 className="text-lg font-semibold">Software Engineer · {job.company}</h3>
              <p className="text-sm text-muted-foreground">
                {job.period} · {job.place}
              </p>
            </div>
            <ul className="list-disc space-y-2 pl-5 leading-relaxed">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {job.note && <p className="rounded-lg bg-muted p-4 text-sm leading-relaxed text-muted-foreground">{job.note}</p>}
            {job.skills.length > 0 && (
              <ul aria-label="Skills used" className="flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <li key={skill}>
                    <Badge variant="secondary">{skill}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </TabsContent>
      ))}
    </Tabs>
  )
}
