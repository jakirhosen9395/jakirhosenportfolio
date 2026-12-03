import Link from 'next/link'
import { ArrowRight, Code2, ExternalLink, GitBranch } from 'lucide-react'
import Carousel from '@/components/shared/Carousel'
import { TechBadge } from '@/components/shared/TechLogo'
import VisualCover from '@/components/shared/VisualCover'
import type { Project } from '@/types/portfolio'

export default function ProjectsSection({ projects }: { projects: Project[] }) {
  const featured = projects.slice(0, 3)

  return (
    <section id="projects" className="border-b border-border bg-background py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Featured Projects
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-text-main sm:text-3xl">
              Selected architecture &amp; security implementations.
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary transition hover:text-cyan"
          >
            Explore All Projects <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <Carousel itemCount={featured.length} label="Featured projects">
          {featured.map((project) => (
            <article
              key={project.slug}
              className="group flex w-[88%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-xs transition hover:border-electric/50 hover:shadow-md sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <VisualCover
                src={project.coverImage}
                alt={project.title}
                category={project.category}
                sizes="(max-width: 1024px) 90vw, 33vw"
                className="h-44"
              />

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-bold tracking-tight text-text-main transition group-hover:text-primary">
                  <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-6 text-text-muted">{project.shortDescription}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <TechBadge key={tech} name={tech} compact />
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition hover:text-cyan"
                  >
                    Case Study <ArrowRight className="h-4 w-4" />
                  </Link>
                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-medium text-text-main transition hover:border-electric hover:text-primary"
                      >
                        <Code2 className="h-3.5 w-3.5 text-primary" /> GitHub
                      </a>
                    )}
                    {project.gitlabUrl && (
                      <a
                        href={project.gitlabUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitLab repository`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-medium text-text-main transition hover:border-electric hover:text-primary"
                      >
                        <GitBranch className="h-3.5 w-3.5 text-primary" /> GitLab
                      </a>
                    )}
                    {!project.githubUrl && !project.gitlabUrl && project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} live site`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-medium text-text-main transition hover:border-electric hover:text-primary"
                      >
                        <ExternalLink className="h-3.5 w-3.5 text-primary" /> Live
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </Carousel>
      </div>
    </section>
  )
}
