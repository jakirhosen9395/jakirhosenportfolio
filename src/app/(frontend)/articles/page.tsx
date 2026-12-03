import type { Metadata } from 'next'
import ArticlesExplorer from '@/components/articles/ArticlesExplorer'
import { getPortfolioContent } from '@/sanity/lib/content'

export const metadata: Metadata = {
  title: 'Technical Articles & Engineering Journal',
  description:
    'In-depth DevOps, secrets management, Wazuh SIEM, observability, and CI/CD engineering notes by Md. Jakir Hosen.',
}

export default async function ArticlesPage() {
  const { articles } = await getPortfolioContent()

  return (
    <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mb-12 max-w-3xl">
        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Engineering Journal
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-text-main sm:text-5xl">
          Infrastructure notes, security patterns, and operational guides.
        </h1>
        <p className="mt-4 text-lg leading-7 text-text-muted">
          Technical write-ups grounded in real infrastructure setups: HashiCorp Vault with Raft and S3 disaster recovery, Wazuh SIEM detection rules, Elastic APM observability, and standardized GitLab CI/CD pipelines.
        </p>
      </div>

      <ArticlesExplorer articles={articles} />
    </main>
  )
}
