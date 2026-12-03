import { Activity, Cpu, Lock, Network, Server, Shield } from 'lucide-react'
import type { SiteSettings } from '@/types/portfolio'

const pillars = [
  {
    icon: Server,
    title: 'Cloud & EDA Infrastructure',
    description:
      'AWS workloads (EC2, VPC, ALB, RDS, S3, Route 53, Auto Scaling), VPC peering, Site-to-Site & Client VPN, and TigerVNC EDA/PDK environments.',
  },
  {
    icon: Lock,
    title: 'Secrets & SIEM Security',
    description:
      'HashiCorp Vault with Raft, KV v2, AppRole, TLS, and encrypted S3 DR paired with Wazuh SIEM SSH, SFTP, and FIM rules.',
  },
  {
    icon: Network,
    title: 'Virtualization & Networking',
    description:
      'Ubuntu & RHEL administration, VMware ESXi, Proxmox VE, KVM, Dell iDRAC, and MikroTik RouterOS VLANs, firewalls, and L2TP VPN.',
  },
  {
    icon: Activity,
    title: 'CI/CD & Observability',
    description:
      'GitLab CI/CD and Jenkins pipelines with SonarQube, Trivy, Docker, Kubernetes, and Argo CD backed by Prometheus, Grafana, and Elastic APM.',
  },
]

export default function AboutSection({ settings }: { settings: SiteSettings }) {
  return (
    <section id="about" className="relative border-b border-border bg-background py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              About Me
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-text-main sm:text-4xl">
              Bridging cloud automation, virtualization, and security operations.
            </h1>

            <div className="mt-6 space-y-4 text-base leading-7 text-text-muted">
              <p>{settings.longIntroduction}</p>
              <p>
                After progressing from DevOps Intern to Junior DevOps Engineer and DevOps Engineer under US-Bangla Group (TechnoNext Software Ltd. and FirstTrip Ltd.), I now serve as a DevOps Engineer-I at GIX System AI managing AWS and on-premises infrastructure.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 border-t border-border pt-6 font-mono text-xs">
              <div className="rounded-xl border border-border bg-surface p-3.5">
                <div className="flex items-center gap-2 text-text-muted">
                  <Shield className="h-3.5 w-3.5 text-primary" />
                  <span>Focus</span>
                </div>
                <div className="mt-1.5 font-semibold text-text-main">DevSecOps &amp; Hybrid Infra</div>
              </div>
              <div className="rounded-xl border border-border bg-surface p-3.5">
                <div className="flex items-center gap-2 text-text-muted">
                  <Cpu className="h-3.5 w-3.5 text-cyan" />
                  <span>Specialized</span>
                </div>
                <div className="mt-1.5 font-semibold text-text-main">EDA / PDK Environments</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {pillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-border bg-white p-6 shadow-xs transition hover:border-electric/50 hover:shadow-md"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h2 className="mb-2 font-mono text-base font-semibold text-text-main">{pillar.title}</h2>
                  <p className="text-sm leading-6 text-text-muted">{pillar.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
