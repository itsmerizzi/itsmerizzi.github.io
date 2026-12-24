import { Mail, MapPin } from 'lucide-react'
import { MotionConfig } from 'motion/react'
import type { ReactNode } from 'react'
import { Counter } from '@/components/counter'
import { Experience } from '@/components/experience'
import { ProjectCard } from '@/components/project-card'
import { Spotlight } from '@/components/spotlight'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { education, email, github, linkedin, projects, skills, stats } from '@/content'

const nav = ['experience', 'projects', 'skills', 'education', 'contact']
const linkClass = 'rounded-sm outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring'
const wrap = 'mx-auto w-full max-w-5xl px-5'

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${wrap} scroll-mt-24 py-14 sm:py-20`}>
      <h2 id={`${id}-title`} className="text-3xl font-bold tracking-tight">
        {title}
      </h2>
      {intro && <p className="mt-2 text-muted-foreground">{intro}</p>}
      <div className="mt-8">{children}</div>
    </section>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Spotlight />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-6`}>
          <a href="#main" className={`${linkClass} py-3 font-bold`}>
            Augusto Rizzi
          </a>
          <nav aria-label="Sections">
            <ul className="flex flex-wrap gap-x-3 text-sm text-muted-foreground sm:gap-x-6">
              {nav.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className={`${linkClass} inline-block py-2 capitalize sm:py-3`}>
                    {id}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main">
        <div className="hero-glow">
          <div className={`${wrap} py-20 text-center sm:py-28`}>
            <p className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1 text-sm text-muted-foreground">
              <MapPin aria-hidden="true" className="size-4" />
              Porto Alegre, Rio Grande do Sul, Brazil
            </p>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-balance sm:text-6xl">Augusto José Rizzi</h1>
            <p className="mt-4 text-lg font-semibold text-balance text-primary sm:text-2xl">
              Software Engineer | PHP, Python, Golang | Scalable Web Platforms
            </p>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
              4+ years building scalable, high-performance systems for fintech and enterprise software. Backend
              architecture, API integration and real-time data, kept aligned with what the business needs.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 shadow-lg shadow-primary/30">
                <a href="#projects">View projects</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 shadow-md">
                <a href="#contact">Get in touch</a>
              </Button>
            </div>
          </div>
        </div>

        <section aria-label="Highlights" className={wrap}>
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((stat) => (
              <li key={stat.label}>
                <Card className="h-full gap-2 px-4 text-center">
                  <p className="text-2xl font-bold whitespace-nowrap text-primary sm:text-3xl">
                    <Counter value={stat.value} />
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </Card>
              </li>
            ))}
          </ul>
        </section>

        <Section id="experience" title="Experience" intro="Pick a company to see what I did there.">
          <Experience />
        </Section>

        <Section id="projects" title="Projects" intro="Personal projects. Open a card for the details.">
          <div className="grid items-start gap-4 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.repo} project={project} />
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="grid gap-4 sm:grid-cols-2">
            {Object.entries(skills).map(([group, items]) => (
              <Card key={group} className="gap-3 px-6">
                <dt className="font-semibold">{group}</dt>
                <dd className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <Badge key={item} variant="secondary" className="text-sm">
                      {item}
                    </Badge>
                  ))}
                </dd>
              </Card>
            ))}
            <Card className="gap-3 px-6">
              <dt className="font-semibold">Spoken languages</dt>
              <dd>English (full professional proficiency), Portuguese (native)</dd>
            </Card>
          </dl>
        </Section>

        <Section id="education" title="Education">
          <ul className="grid gap-4 sm:grid-cols-2">
            {education.map((item) => (
              <li key={item.title}>
                <Card className="h-full gap-2 px-6">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p>{item.school}</p>
                  <p className="text-sm text-muted-foreground">{item.period}</p>
                </Card>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" title="Get in touch" intro="Email is the fastest way to reach me.">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 shadow-lg shadow-primary/30">
              <a href={`mailto:${email}`}>
                <Mail aria-hidden="true" />
                {email}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 shadow-md">
              <a href={linkedin} rel="noopener noreferrer">
                linkedin.com/in/augustojoserizzi
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 shadow-md">
              <a href={github} rel="noopener noreferrer">
                github.com/itsmerizzi
              </a>
            </Button>
          </div>
        </Section>
      </main>

      <footer className="border-t">
        <p className={`${wrap} py-8 text-sm text-muted-foreground`}>Augusto José Rizzi · Porto Alegre, Brazil</p>
      </footer>
    </MotionConfig>
  )
}
