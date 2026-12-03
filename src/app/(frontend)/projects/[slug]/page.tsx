import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Code2, ExternalLink, GitBranch, Link2 } from 'lucide-react'
import { notFound } from 'next/navigation'
import { TechBadge } from '@/components/shared/TechLogo'
import VisualCover from '@/components/shared/VisualCover'
import { slugifyHeading } from '@/lib/utils'
import { getPortfolioContent } from '@/sanity/lib/content'

export async function generateStaticParams() {
  const { projects } = await getPortfolioContent()
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const { projects } = await getPortfolioContent()
  const project = projects.find((item) => item.slug === slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      type: 'article',
      images: project.coverImage ? [project.coverImage] : undefined,
    },
  }
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { projects } = await getPortfolioContent()
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return notFound()
  }

  const sections: Array<[string, string[]]> = (
    [
      ['The Problem', project.problem],
      ['Objectives', project.objectives],
      ['Architecture', project.architecture],
      ['Infrastructure', project.infrastructure],
      ['Deployment', project.deployment],
      ['CI/CD', project.cicd],
      ['Security', project.security],
      ['Observability', project.observability],
      ['Troubleshooting', project.troubleshooting],
      ['Lessons Learned', project.lessonsLearned],
    ] satisfies Array<[string, string[]]>
  ).filter(([, items]) => items.length > 0)

  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <Link href="/projects" className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted transition hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> Back to projects
      </Link>

      <header className="mb-10 overflow-hidden rounded-2xl border border-border bg-white shadow-xs">
        <VisualCover
          src={project.coverImage}
          alt={project.title}
          category={project.category}
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="h-60 sm:h-68"
          priority
        />

        <div className="space-y-6 p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">{project.category}</span>
            <span className="rounded-full border border-primary/20 bg-surface px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
              {project.status}
            </span>
          </div>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-text-main sm:text-4xl lg:text-5xl">{project.title}</h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-text-muted sm:text-lg">
                {project.description || project.shortDescription}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-main transition hover:border-electric hover:text-primary"
                >
                  <Code2 className="h-4 w-4 text-primary" /> GitHub Repo
                </a>
              )}
              {project.gitlabUrl && (
                <a
                  href={project.gitlabUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-main transition hover:border-electric hover:text-primary"
                >
                  <GitBranch className="h-4 w-4 text-primary" /> GitLab Repo
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-main transition hover:border-electric hover:text-primary"
                >
                  <ExternalLink className="h-4 w-4 text-cyan" /> Live Demo
                </a>
              )}
              {project.documentationUrl && (
                <a
                  href={project.documentationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-main transition hover:border-electric hover:text-primary"
                >
                  <Link2 className="h-4 w-4 text-primary" /> Docs
                </a>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <TechBadge key={technology} name={technology} />
            ))}
          </div>
        </div>
      </header>

      <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-6">
          {sections.map(([heading, items]) => (
            <section key={heading} id={slugifyHeading(heading)} className="rounded-2xl border border-border bg-white p-6 shadow-xs">
              <h2 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">{heading}</h2>
              <ul className="space-y-3 text-text-muted">
                {items.map((item) => (
                  <li key={item} className="flex gap-3 text-base leading-7">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          {sections.length > 0 && (
            <div className="rounded-2xl border border-border bg-white p-6 shadow-xs">
              <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">Case Study Sections</h3>
              <nav aria-label="Case study sections" className="space-y-1.5">
                {sections.map(([heading]) => (
                  <a
                    key={heading}
                    href={`#${slugifyHeading(heading)}`}
                    className="block rounded-lg px-3 py-1.5 text-sm text-text-muted transition hover:bg-surface hover:text-primary"
                  >
                    {heading}
                  </a>
                ))}
              </nav>
            </div>
          )}

          {project.gallery.length > 0 && (
            <div className="rounded-2xl border border-border bg-white p-6 shadow-xs">
              <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">Gallery</h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {project.gallery.map((image) => (
                  <div key={image} className="relative h-36 overflow-hidden rounded-lg border border-border">
                    <Image src={image} alt={project.title} fill sizes="(max-width: 1024px) 50vw, 400px" className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </main>
  )
}
