import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  BriefcaseBusiness,
  Code,
  Database,
  FolderGit2,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Rocket,
  Sparkles,
  Trophy,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { MotionConfig, motion, useScroll } from 'motion/react'
import type { ReactNode } from 'react'
import { siGithub } from 'simple-icons'
import { Counter } from '@/components/counter'
import { Experience } from '@/components/experience'
import { ProjectCard } from '@/components/project-card'
import { Spotlight } from '@/components/spotlight'
import { BrandIcon, TechList } from '@/components/tech-list'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { education, email, github, linkedin, projects, skills } from '@/content'
import { reveal } from '@/lib/reveal'

const nav = ['experience', 'projects', 'skills', 'education', 'contact']
const linkClass = 'rounded-sm outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring'
const wrap = 'mx-auto w-full max-w-5xl px-5'
const lift =
  'h-full transition-[translate,border-color,box-shadow] duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/10 motion-safe:hover:-translate-y-1'
const iconBox =
  'inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary transition-[rotate,scale] duration-300 motion-safe:group-hover:scale-110 motion-safe:group-hover:-rotate-6'

const skillIcons: Record<keyof typeof skills, LucideIcon> = {
  Languages: Code,
  'Frameworks and runtimes': Boxes,
  Databases: Database,
  'Tools and platforms': Wrench,
  Practice: Rocket,
}

type SectionProps = { id: string; title: string; icon: LucideIcon; intro?: string; children: ReactNode }

function Section({ id, title, icon: Icon, intro, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${wrap} scroll-mt-24 py-14 sm:py-20`}>
      <motion.div {...reveal()}>
        <h2 id={`${id}-title`} className="group flex items-center gap-3 text-3xl font-bold tracking-tight">
          <span aria-hidden="true" className={iconBox}>
            <Icon className="size-5" />
          </span>
          {title}
        </h2>
        {intro && <p className="mt-2 text-muted-foreground">{intro}</p>}
      </motion.div>
      <div className="mt-8">{children}</div>
    </section>
  )
}

/** The "in" mark; neither icon package ships a LinkedIn logo. */
function LinkedIn() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 9h4v12H3zM5 3a2.2 2.2 0 1 1 0 4.4A2.2 2.2 0 0 1 5 3zM10 9h3.8v1.8c.6-1.1 2-2.1 4-2.1 3.3 0 4.2 2 4.2 5.2V21h-4v-6.3c0-1.6-.4-2.8-2-2.8s-2 1.2-2 2.9V21h-4z" />
    </svg>
  )
}

export default function App() {
  const { scrollYProgress } = useScroll()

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
        <div className={`${wrap} flex flex-wrap items-center gap-x-6`}>
          <a href="#main" className={`${linkClass} mr-auto py-3 font-bold`}>
            Augusto Rizzi
          </a>
          <nav aria-label="Sections" className="order-last w-full sm:order-none sm:w-auto">
            <ul className="flex flex-wrap gap-x-3 text-sm text-muted-foreground sm:gap-x-6">
              {nav.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={`${linkClass} relative inline-block py-2 capitalize after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:after:scale-x-100 motion-reduce:after:transition-none sm:py-3 sm:after:bottom-2`}
                  >
                    {id}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
        <motion.div aria-hidden="true" className="h-0.5 origin-left bg-primary" style={{ scaleX: scrollYProgress }} />
      </header>

      <main id="main">
        <div className="hero-glow relative isolate overflow-hidden">
          <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />
          <div aria-hidden="true" className="blob absolute -top-10 left-[8%] -z-10 size-72 rounded-full" />
          <div aria-hidden="true" className="blob blob-alt absolute right-[6%] bottom-16 -z-10 size-80 rounded-full" />
          <div className={`${wrap} py-20 text-center sm:py-28`}>
            <motion.p
              {...reveal()}
              className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1 text-sm text-muted-foreground"
            >
              <MapPin aria-hidden="true" className="size-4" />
              Porto Alegre, Rio Grande do Sul, Brazil
            </motion.p>
            <motion.h1 {...reveal(0.1)} className="mt-6 text-4xl font-extrabold tracking-tight text-balance sm:text-6xl">
              Augusto José Rizzi
            </motion.h1>
            <motion.p {...reveal(0.2)} className="mt-4 text-lg font-semibold text-balance text-primary sm:text-2xl">
              Software Engineer | PHP, Python, Golang | Scalable Web Platforms
            </motion.p>
            <motion.p {...reveal(0.3)} className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
              5 years building scalable, high-performance systems for fintech and enterprise software. Backend
              architecture, API integration and real-time data, kept aligned with what the business needs.
            </motion.p>
            <motion.div {...reveal(0.4)} className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="group h-12 shadow-lg shadow-primary/30">
                <a href="#projects">
                  View projects
                  <ArrowRight aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-x-1" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 shadow-md">
                <a href="#contact">Get in touch</a>
              </Button>
            </motion.div>
          </div>
        </div>

        <section aria-label="Highlights" className={wrap}>
          <ul className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2">
            <motion.li {...reveal()}>
              <Card className={`group flex-row items-center gap-4 px-6 ${lift}`}>
                <span aria-hidden="true" className={`${iconBox} size-14`}>
                  <BriefcaseBusiness className="size-7" />
                </span>
                <p className="text-muted-foreground">
                  <span className="block text-3xl font-bold text-primary">
                    <Counter value="5" /> years
                  </span>
                  of experience
                </p>
              </Card>
            </motion.li>
            <motion.li {...reveal(0.12)}>
              <Card className={`group flex-row items-center gap-4 px-6 ${lift}`}>
                <motion.span
                  aria-hidden="true"
                  className="inline-flex size-14 shrink-0 items-center justify-center rounded-lg bg-amber-400/20 text-amber-700 dark:text-amber-300"
                  initial={{ rotate: 0, scale: 0.6 }}
                  whileInView={{ rotate: [0, -14, 12, -8, 0], scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.4 }}
                >
                  <Trophy className="size-7" />
                </motion.span>
                <p className="text-muted-foreground">
                  <span className="block text-xl font-bold text-foreground">Clubista de Valor</span>
                  Top performer among 300+ staff, March 2026
                </p>
              </Card>
            </motion.li>
          </ul>
        </section>

        <Section id="experience" title="Experience" icon={BriefcaseBusiness} intro="Pick a company to see what I did there.">
          <motion.div {...reveal(0.1)}>
            <Experience />
          </motion.div>
        </Section>

        <Section id="projects" title="Projects" icon={FolderGit2} intro="Personal projects. Open a card for the details.">
          <div className="grid items-start gap-4 lg:grid-cols-3">
            {projects.map((project, i) => (
              <motion.div key={project.repo} {...reveal(i * 0.12)}>
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills" icon={Sparkles}>
          <ul className="grid gap-4 sm:grid-cols-2">
            {Object.entries(skills).map(([group, items], i) => {
              const Icon = skillIcons[group as keyof typeof skills]
              return (
                <motion.li key={group} {...reveal((i % 2) * 0.1)}>
                  <Card className={`group gap-4 px-6 ${lift}`}>
                    <h3 className="flex items-center gap-3 font-semibold">
                      <span aria-hidden="true" className={iconBox}>
                        <Icon className="size-5" />
                      </span>
                      {group}
                    </h3>
                    <TechList label={group} items={items} />
                  </Card>
                </motion.li>
              )
            })}
            <motion.li {...reveal(0.1)}>
              <Card className={`group gap-4 px-6 ${lift}`}>
                <h3 className="flex items-center gap-3 font-semibold">
                  <span aria-hidden="true" className={iconBox}>
                    <Languages className="size-5" />
                  </span>
                  Spoken languages
                </h3>
                <p>English (full professional proficiency), Portuguese (native)</p>
              </Card>
            </motion.li>
          </ul>
        </Section>

        <Section id="education" title="Education" icon={GraduationCap}>
          <ul className="grid gap-4 sm:grid-cols-2">
            {education.map((item, i) => (
              <motion.li key={item.title} {...reveal(i * 0.12)}>
                <Card className={`group gap-2 px-6 ${lift}`}>
                  <span className="flex h-16 w-28 items-center justify-center rounded-lg border bg-white transition-[rotate,scale] duration-300 motion-safe:group-hover:scale-105">
                    <img src={item.logo.src} width={item.logo.width} height={item.logo.height} alt="" />
                  </span>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p>
                    <a href={item.url} rel="noopener noreferrer" className={`${linkClass} underline underline-offset-4`}>
                      {item.school}
                      <ArrowUpRight aria-hidden="true" className="ml-1 inline size-4" />
                    </a>
                  </p>
                  <p className="text-sm text-muted-foreground">{item.period}</p>
                </Card>
              </motion.li>
            ))}
          </ul>
        </Section>

        <section id="contact" aria-labelledby="contact-title" className="contact-band mt-10 scroll-mt-20">
          <div className={`${wrap} py-20 text-center sm:py-28`}>
            <motion.h2 {...reveal()} id="contact-title" className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Get in touch
            </motion.h2>
            <motion.p {...reveal(0.1)} className="mt-3 text-lg font-medium">
              Email is the fastest way to reach me.
            </motion.p>
            <motion.div {...reveal(0.2)} className="mt-8 flex flex-col flex-wrap justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="band-solid group h-12">
                <a href={`mailto:${email}`}>
                  <Mail aria-hidden="true" className="motion-safe:group-hover:animate-bounce" />
                  {email}
                </a>
              </Button>
              <Button asChild size="lg" variant="secondary" className="band-outline h-12">
                <a href={linkedin} rel="noopener noreferrer">
                  <LinkedIn />
                  linkedin.com/in/augustojoserizzi
                </a>
              </Button>
              <Button asChild size="lg" variant="secondary" className="band-outline h-12">
                <a href={github} rel="noopener noreferrer">
                  <BrandIcon icon={siGithub} />
                  github.com/itsmerizzi
                </a>
              </Button>
            </motion.div>
            <p className="mt-14 text-sm font-medium">Augusto José Rizzi · Porto Alegre, Brazil</p>
          </div>
        </section>
      </main>
    </MotionConfig>
  )
}
