import {
  Activity,
  Cloud,
  Code2,
  Cpu,
  Database,
  DatabaseZap,
  GitBranch,
  HardDrive,
  KeyRound,
  Layers3,
  Monitor,
  Network,
  Server,
  ServerCog,
  Shield,
  ShieldAlert,
  Terminal,
  TerminalSquare,
  type LucideIcon,
} from 'lucide-react'
import { TechBadge } from '@/components/shared/TechLogo'
import type { SkillCategory } from '@/types/portfolio'

const iconRegistry: Record<string, LucideIcon> = {
  Cloud,
  Layers3,
  GitBranch,
  KeyRound,
  ShieldAlert,
  Activity,
  TerminalSquare,
  ServerCog,
  Network,
  Database,
  DatabaseZap,
  HardDrive,
  Code2,
  Cpu,
  Monitor,
  Shield,
  Server,
  Terminal,
}

export default function SkillsSection({ skillCategories }: { skillCategories: SkillCategory[] }) {
  return (
    <section id="skills" className="relative border-b border-border bg-background py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Technical Stack
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-text-main sm:text-4xl">
              Complete skills matrix by engineering domain.
            </h2>
          </div>
          <p className="font-mono text-xs text-text-muted">{skillCategories.length} specialized categories</p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const Icon = iconRegistry[category.icon] ?? Terminal
            return (
              <div
                key={category.name}
                className="group rounded-2xl border border-border bg-white p-5 shadow-xs transition hover:border-electric/50 hover:shadow-md"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-text-main">
                      {category.name}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-text-muted">{category.skills.length}</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <TechBadge key={skill} name={skill} compact />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
