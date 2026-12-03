import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Code2, ExternalLink, GitBranch } from 'lucide-react'
import { TechBadge } from '@/components/shared/TechLogo'
import VisualCover from '@/components/shared/VisualCover'
import { getPortfolioContent } from '@/sanity/lib/content'

export const metadata: Metadata = {
  title: 'Projects & Architecture Case Studies',
  description:
    'Infrastructure, secrets management, Wazuh SIEM security monitoring, and AWS CI/CD engineering case studies by Md. Jakir Hosen.',
}

export default async function ProjectsPage() {
  const { projects } = await getPortfolioContent()

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mb-12 max-w-3xl">
        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Featured Work
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-text-main sm:text-5xl">
          Infrastructure &amp; security case studies.
        </h1>
        <p className="mt-4 text-lg leading-7 text-text-muted">
          Detailed engineering breakdowns across HashiCorp Vault disaster recovery, Wazuh SIEM detection rules, and AWS microservice delivery.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-xs transition hover:border-electric/50 hover:shadow-md"
          >
            <VisualCover
              src={project.coverImage}
              alt={project.title}
              category={project.category}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-56"
            />

            <div className="flex flex-1 flex-col p-6">
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  {project.category}
                </span>
                <span className="rounded-full border border-primary/20 bg-surface px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                  {project.status}
                </span>
              </div>

              <h2 className="mb-3 text-2xl font-bold text-text-main transition group-hover:text-primary">
                <Link href={`/projects/${project.slug}`}>{project.title}</Link>
              </h2>
              <p className="mb-6 flex-1 text-sm leading-7 text-text-muted sm:text-base">{project.shortDescription}</p>

              <div className="mb-6 flex flex-wrap gap-2">
                {project.technologies.slice(0, 5).map((tech) => (
                  <TechBadge key={tech} name={tech} compact />
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-dark"
                >
                  Case Study <ArrowUpRight className="h-4 w-4" />
                </Link>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-main transition hover:border-electric hover:text-primary"
                  >
                    <Code2 className="h-4 w-4 text-primary" /> GitHub
                  </a>
                )}
                {project.gitlabUrl && (
                  <a
                    href={project.gitlabUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-main transition hover:border-electric hover:text-primary"
                  >
                    <GitBranch className="h-4 w-4 text-primary" /> GitLab
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-main transition hover:border-electric hover:text-primary"
                  >
                    <ExternalLink className="h-4 w-4 text-cyan" /> Live
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
