import Link from 'next/link'
import { ArrowRight, Building2, Calendar } from 'lucide-react'
import { TechBadge } from '@/components/shared/TechLogo'
import type { Experience } from '@/types/portfolio'

export default function ExperienceSection({
  experiences,
  compact = true,
}: {
  experiences: Experience[]
  compact?: boolean
}) {
  return (
    <section id="experience" className="border-b border-border bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Experience
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-text-main sm:text-3xl">
              Career progression in DevOps &amp; infrastructure.
            </h2>
          </div>
          {compact && (
            <Link
              href="/about#experience"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary transition hover:text-cyan"
            >
              Full Experience &amp; Credentials <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        <div className={compact ? 'grid gap-5 md:grid-cols-2' : 'space-y-6'}>
          {experiences.map((exp) => (
            <div
              key={`${exp.company}-${exp.role}-${exp.period}`}
              className="rounded-2xl border border-border bg-white p-6 shadow-xs transition hover:border-electric/45"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-text-main">{exp.role}</h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 font-mono text-xs text-primary">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <Building2 className="h-3.5 w-3.5 text-cyan" />
                      {exp.company}
                    </span>
                    {exp.context && <span className="text-text-muted">• {exp.context}</span>}
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                    exp.current
                      ? 'border-primary/30 bg-surface text-primary'
                      : 'border-border bg-surface/70 text-text-muted'
                  }`}
                >
                  <Calendar className="h-3 w-3" />
                  {exp.period}
                </span>
              </div>

              <p className="mt-3 text-sm leading-6 text-text-muted">{exp.description}</p>

              {!compact && exp.responsibilities.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-border pt-4 text-sm leading-6 text-text-muted">
                  {exp.responsibilities.map((task) => (
                    <li key={task} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-4 flex flex-wrap gap-2">
                {(compact ? exp.technologies.slice(0, 4) : exp.technologies).map((tech) => (
                  <TechBadge key={tech} name={tech} compact />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
