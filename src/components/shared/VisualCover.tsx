import Image from 'next/image'
import { Activity, ArrowRight, Cloud, GitBranch, KeyRound, ShieldAlert, TerminalSquare } from 'lucide-react'

const categoryConfig: Record<
  string,
  {
    badge: string
    tint: string
    icon: typeof Cloud
    nodes: [string, string, string]
  }
> = {
  'Secrets & Identity': {
    badge: 'VAULT • RAFT • S3 DR',
    tint: 'from-blue-50 via-cyan-50/60 to-white',
    icon: KeyRound,
    nodes: ['TLS Listener', 'Raft + AppRole', 'Encrypted S3 DR'],
  },
  'Security Monitoring': {
    badge: 'WAZUH SIEM • FIM • SMTP',
    tint: 'from-cyan-50 via-blue-50/50 to-white',
    icon: ShieldAlert,
    nodes: ['Linux + MikroTik', 'Wazuh Rules', 'SMTP Alerting'],
  },
  'Cloud & CI/CD': {
    badge: 'AWS • GITLAB • KUBERNETES',
    tint: 'from-blue-50 via-sky-50/60 to-white',
    icon: Cloud,
    nodes: ['VPC + ALB + R53', 'GitLab CI/CD', 'Docker & K8s'],
  },
  Observability: {
    badge: 'ELASTIC APM • KIBANA',
    tint: 'from-cyan-50 via-sky-50/50 to-white',
    icon: Activity,
    nodes: ['Elastic APM', 'Bounded ES', 'Discord Alerts'],
  },
  'CI/CD & DevSecOps': {
    badge: 'PIPELINE • DEVSECOPS',
    tint: 'from-blue-50 via-cyan-50/50 to-white',
    icon: GitBranch,
    nodes: ['SonarQube Gate', 'Trivy Scan', 'Argo CD Sync'],
  },
}

const defaultConfig = {
  badge: 'DEVOPS ARCHITECTURE',
  tint: 'from-blue-50 via-cyan-50/50 to-white',
  icon: TerminalSquare,
  nodes: ['Provision', 'Automate', 'Observe'] as [string, string, string],
}

export default function VisualCover({
  src,
  alt,
  category,
  sizes = '(max-width: 1024px) 100vw, 50vw',
  className = 'h-48',
  priority = false,
}: {
  src?: string
  alt: string
  category: string
  title?: string
  tags?: string[]
  sizes?: string
  className?: string
  priority?: boolean
}) {
  if (src) {
    return (
      <div className={`relative w-full overflow-hidden border-b border-border bg-surface ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
    )
  }

  const config = categoryConfig[category] ?? defaultConfig
  const Icon = config.icon

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden border-b border-border bg-gradient-to-br p-5 ${config.tint} ${className}`}
      aria-hidden="true"
    >
      <div className="engineering-grid absolute inset-0 opacity-90" />

      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-md border border-primary/20 bg-white px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-primary shadow-2xs">
          <Icon className="h-3.5 w-3.5 text-cyan" />
          {config.badge}
        </span>
      </div>

      <div className="relative z-10 my-auto flex items-center justify-between gap-2 pt-2">
        {config.nodes.map((node, index) => (
          <div key={node} className="flex flex-1 items-center gap-1.5">
            <div className="w-full rounded-xl border border-border bg-white px-2.5 py-2.5 text-center shadow-xs">
              <div className="font-mono text-[9px] font-semibold uppercase tracking-wider text-cyan">0{index + 1}</div>
              <div className="mt-0.5 truncate font-mono text-[11px] font-semibold text-text-main">{node}</div>
            </div>
            {index < config.nodes.length - 1 && (
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-electric" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
