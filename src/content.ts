export const email = 'augusto04rizzi@gmail.com'
export const linkedin = 'https://www.linkedin.com/in/augustojoserizzi'
export const github = 'https://github.com/itsmerizzi'

export const stats = [
  { value: '4+', label: 'years of professional experience' },
  { value: '90%+', label: 'faster asset allocation engine' },
  { value: '30s → 2–3s', label: 'allocation execution time' },
  { value: '300+', label: 'staff; I won the top-performer award “Clubista de Valor”' },
]

export const jobs = [
  {
    id: 'zerofila',
    tab: 'Zerofila',
    company: 'Zerofila by Pipeor',
    period: 'Oct 2026 – Present',
    place: 'Porto Alegre, Brazil (Remote)',
    points: ['Building Sicredi’s e-commerce platform.'],
    note: 'Sicredi is Brazil’s first cooperative financial institution, with more than 10 million members and 3,000+ service points across the country.',
    skills: [],
  },
  {
    id: 'clube',
    tab: 'Clube do Valor',
    company: 'Clube do Valor',
    period: 'Oct 2025 – Oct 2026',
    place: 'Porto Alegre, Brazil (Hybrid)',
    points: [
      'Refactored complex asset allocation algorithms (equities, investment funds, REITs/FIIs, US stocks) in PHP/Laravel, eliminating N+1 query bottlenecks: execution time went from 30s to 2–3s, a 90%+ performance gain.',
      'Designed and built an internal real-time order allocation platform with WebSockets (Laravel Reverb) for instant multi-user sync, like collaborative editing in Google Sheets. The entire trading desk adopted it and spreadsheets were completely replaced.',
      'Built an event-driven integration between HubSpot CRM and internal systems (HubSpot API and webhooks), replicating pipelines and tickets internally while keeping HubSpot as the source of truth.',
      'Awarded “Clubista de Valor” (March 2026), the monthly recognition for the top-performing employee among 300+ staff, within the first four months.',
      'Partnered with product stakeholders and trading desk leadership on backlog grooming, prioritization and roadmap alignment.',
    ],
    skills: ['PHP', 'Laravel', 'Vue.js', 'WebSockets', 'HubSpot API'],
  },
  {
    id: 'eccosys',
    tab: 'Eccosys',
    company: 'Eccosys - ERP E-commerce',
    period: 'Feb 2023 – Oct 2025',
    place: 'Bento Gonçalves, Brazil (Hybrid)',
    points: [
      'Built “PDV Eccosys” from the ground up: a high-speed point-of-sale system with real-time stock lookup, item and total-sale discounts, and a keyboard-shortcut-driven interface that allows checkout in under 30 seconds.',
      'Developed and evolved scalable PHP systems, owning the full lifecycle from requirements to delivery, including software and database architecture.',
      'Integrated third-party APIs, with emphasis on financial solutions and electronic invoicing (NF-e).',
      'Built and maintained monoliths and distributed microservices.',
      'Fixed bugs and continuously improved production systems, reducing technical debt.',
    ],
    skills: [],
  },
  {
    id: 'hos',
    tab: 'HOS Systems',
    company: 'HOS Systems',
    period: 'Jun 2022 – Feb 2023',
    place: 'Bento Gonçalves, Brazil',
    points: [
      'Provided technical support for PHP-based systems used by pharmacy clients, in daily communication with accountants and IT technicians.',
      'Handled tax and fiscal compliance issues for pharmaceutical retail.',
      'Worked daily with Firebird databases (queries, troubleshooting), Linux environments and networking in server/workstation client setups.',
    ],
    skills: [],
  },
]

export const projects = [
  {
    name: 'Payment Processing Platform',
    repo: 'payment-processing-platform',
    tagline: 'Simulated payments built to be safe to retry.',
    description:
      'A simulated payment processing platform built in stages for study, with idempotent APIs, a transactional outbox, queue workers with retries and a dead-letter queue, signed webhooks and per-merchant isolation.',
    stack: ['Go', 'PostgreSQL', 'SQS (ElasticMQ locally)', 'Prometheus', 'Docker'],
  },
  {
    name: 'fraud-stream',
    repo: 'fraud-stream',
    tagline: 'Streaming fraud detection on Kafka, tested to failure.',
    description:
      'A streaming fraud-detection pipeline on Kafka with exactly-once rule decisions, backpressure and a dead-letter queue, built to find out how much load it takes, where it breaks and what it still guarantees when parts of it fail.',
    stack: ['Go', 'Kafka', 'PostgreSQL', 'Prometheus', 'Grafana', 'Docker'],
  },
  {
    name: 'Agent Orchestration System',
    repo: 'agent-orchestration-system',
    tagline: 'Multi-agent incident triage with human approval.',
    description:
      'A multi-agent incident-triage demo that runs locally: a supervisor routes alerts to specialized agents, and risky actions on critical services pause until a human approves or rejects them.',
    stack: ['Python', 'LangGraph', 'FastAPI', 'Celery', 'Redis', 'PostgreSQL', 'ChromaDB', 'React', 'Docker'],
  },
]

export const skills = {
  Languages: ['Python', 'Go', 'PHP', 'Java', 'JavaScript', 'TypeScript'],
  'Frameworks and runtimes': ['Node.js', 'React.js', 'Vue.js', 'Laravel'],
  Databases: ['PostgreSQL', 'MySQL'],
  'Tools and platforms': ['Docker', 'AWS Lambda', 'Git', 'PHPUnit', 'n8n', 'HubSpot', 'Claude Code'],
  Practice: ['End to End Delivery'],
}

export const education = [
  {
    title: 'Postgraduate (Lato Sensu) in Software Architecture',
    school: 'FIAP',
    period: 'May 2026 – May 2027 (in progress)',
  },
  {
    title: 'Analysis and Systems Development',
    school: 'Pontifícia Universidade Católica do Rio Grande do Sul (PUCRS)',
    period: 'Jun 2023 – Dec 2025',
  },
]
