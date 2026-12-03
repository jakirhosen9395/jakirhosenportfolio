import { ArrowUpRight, FolderGit2, GitBranch } from 'lucide-react'
import { openSourceRepos } from '@/lib/site-data'

export default function OpenSourceSection() {
  return (
    <section id="open-source" className="relative border-b border-border bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Open Source
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-text-main sm:text-4xl">
              GitHub &amp; GitLab repositories.
            </h2>
          </div>
          <a
            href="https://github.com/jakirhosen9395"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm font-medium text-primary transition hover:text-cyan"
          >
            github.com/jakirhosen9395 <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {openSourceRepos.map((repo) => (
            <a
              key={repo.url}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-border bg-white p-5 shadow-xs transition hover:border-electric/50 hover:shadow-md"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                    <GitBranch className="h-3.5 w-3.5 text-cyan" />
                    {repo.platform}
                  </span>
                  <span className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-text-muted">
                    {repo.category}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <FolderGit2 className="h-4 w-4 shrink-0 text-text-muted transition group-hover:text-primary" />
                  <h3 className="truncate font-mono text-sm font-semibold text-text-main group-hover:text-primary">
                    {repo.name}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-6 text-text-muted">{repo.description}</p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-3">
                {repo.topics.slice(0, 3).map((topic) => (
                  <span
                    key={topic}
                    className="rounded bg-surface px-2 py-0.5 font-mono text-[10px] text-text-muted"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
