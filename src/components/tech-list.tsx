import { Cloud, FlaskConical, Infinity as Delivery, type LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import {
  siApachekafka,
  siCelery,
  siClaudecode,
  siDocker,
  siFastapi,
  siGit,
  siGo,
  siGrafana,
  siHubspot,
  siJavascript,
  siLanggraph,
  siLaravel,
  siMysql,
  siN8n,
  siNodedotjs,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siPrometheus,
  siPython,
  siReact,
  siRedis,
  siTypescript,
  siVuedotjs,
  type SimpleIcon,
} from 'simple-icons'
import { Badge } from '@/components/ui/badge'
import { reveal } from '@/lib/reveal'

const logos: Record<string, SimpleIcon> = {
  Python: siPython,
  Go: siGo,
  PHP: siPhp,
  Java: siOpenjdk,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  'Node.js': siNodedotjs,
  React: siReact,
  'React.js': siReact,
  'Vue.js': siVuedotjs,
  Laravel: siLaravel,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  Docker: siDocker,
  Git: siGit,
  n8n: siN8n,
  HubSpot: siHubspot,
  'HubSpot API': siHubspot,
  'Claude Code': siClaudecode,
  Kafka: siApachekafka,
  Prometheus: siPrometheus,
  Grafana: siGrafana,
  Redis: siRedis,
  FastAPI: siFastapi,
  Celery: siCelery,
  LangGraph: siLanggraph,
}

// No brand logo available for these.
const generic: Record<string, LucideIcon> = {
  'AWS Lambda': Cloud,
  PHPUnit: FlaskConical,
  'End to End Delivery': Delivery,
}

export function BrandIcon({ icon, className }: { icon: SimpleIcon; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d={icon.path} />
    </svg>
  )
}

export function TechList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item, i) => {
        const logo = logos[item]
        const Icon = generic[item]
        return (
          <motion.li key={item} {...reveal(i * 0.04)}>
            <Badge variant="secondary" className="gap-1.5 px-2.5 py-1 text-xs transition-[translate,color] hover:text-primary motion-safe:hover:-translate-y-0.5">
              {logo && <BrandIcon icon={logo} className="size-3.5!" />}
              {Icon && <Icon aria-hidden="true" className="size-3.5!" />}
              {item}
            </Badge>
          </motion.li>
        )
      })}
    </ul>
  )
}
