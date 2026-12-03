import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Code2,
  FolderGit2,
  Info,
  Lightbulb,
  User,
} from 'lucide-react'
import { notFound } from 'next/navigation'
import CodeBlock from '@/components/articles/CodeBlock'
import ReadingProgress from '@/components/articles/ReadingProgress'
import RichText from '@/components/articles/RichText'
import TableOfContents, { type TocHeading } from '@/components/articles/TableOfContents'
import VisualCover from '@/components/shared/VisualCover'
import { formatDisplayDate } from '@/lib/utils'
import { getPortfolioContent } from '@/sanity/lib/content'
import type { ArticleBlock } from '@/types/portfolio'

export async function generateStaticParams() {
  const { articles } = await getPortfolioContent()
  return articles.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const { articles } = await getPortfolioContent()
  const article = articles.find((item) => item.slug === slug)
  if (!article) return {}
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      publishedTime: article.publishedDate || undefined,
      authors: [article.author],
      tags: article.tags,
      images: article.coverImage ? [article.coverImage] : undefined,
    },
  }
}

function CalloutBlock({
  variant,
  title,
  text,
}: {
  variant: 'note' | 'tip' | 'warning'
  title: string
  text: string
}) {
  const styles =
    variant === 'warning'
      ? {
          container: 'border-amber-200 bg-amber-50',
          icon: AlertTriangle,
          iconColor: 'text-amber-600',
        }
      : variant === 'tip'
        ? {
            container: 'border-cyan/30 bg-cyan/5',
            icon: Lightbulb,
            iconColor: 'text-cyan',
          }
        : {
            container: 'border-primary/20 bg-surface',
            icon: Info,
            iconColor: 'text-primary',
          }

  const Icon = styles.icon

  return (
    <div className={`my-6 rounded-xl border p-5 ${styles.container}`}>
      <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-text-main">
        <Icon className={`h-4 w-4 ${styles.iconColor}`} />
        {title}
      </div>
      <p className="text-sm leading-7 text-text-muted">
        <RichText text={text} />
      </p>
    </div>
  )
}

function renderBlocks(blocks: ArticleBlock[], fallbackParagraphs: string[]) {
  if (!blocks.length) {
    return fallbackParagraphs.map((paragraph, idx) => (
      <p key={`${idx}-${paragraph.slice(0, 16)}`} className="text-base leading-8 text-text-muted sm:text-[17px]">
        <RichText text={paragraph} />
      </p>
    ))
  }

  return blocks.map((block, index) => {
    if (block.type === 'heading') {
      if (block.level === 3) {
        return (
          <h3
            key={block.id || index}
            id={block.id}
            className="mt-8 mb-3 scroll-mt-24 text-xl font-semibold tracking-tight text-text-main"
          >
            {block.text}
          </h3>
        )
      }
      return (
        <h2
          key={block.id || index}
          id={block.id}
          className="mt-10 mb-4 scroll-mt-24 border-b border-border pb-2.5 text-2xl font-bold tracking-tight text-text-main sm:text-[26px]"
        >
          {block.text}
        </h2>
      )
    }

    if (block.type === 'paragraph') {
      return (
        <p key={index} className="my-4 text-base leading-8 text-text-muted sm:text-[17px]">
          <RichText text={block.text} />
        </p>
      )
    }

    if (block.type === 'list') {
      const ListTag = block.ordered ? 'ol' : 'ul'
      return (
        <ListTag
          key={index}
          className={`my-5 space-y-2.5 pl-5 text-base leading-7 text-text-muted ${
            block.ordered ? 'list-decimal' : 'list-disc marker:text-primary'
          }`}
        >
          {block.items.map((item, itemIdx) => (
            <li key={itemIdx} className="pl-1">
              <RichText text={item} />
            </li>
          ))}
        </ListTag>
      )
    }

    if (block.type === 'code') {
      return <CodeBlock key={index} code={block.code} language={block.language} filename={block.filename} />
    }

    if (block.type === 'callout') {
      return <CalloutBlock key={index} variant={block.variant} title={block.title} text={block.text} />
    }

    if (block.type === 'image') {
      return (
        <figure key={index} className="my-6 overflow-hidden rounded-xl border border-border bg-surface">
          <div className="relative h-72 w-full sm:h-96">
            <Image src={block.url} alt={block.alt || 'Article figure'} fill className="object-cover" />
          </div>
          {block.caption && (
            <figcaption className="border-t border-border px-4 py-2.5 text-center font-mono text-xs text-text-muted">
              {block.caption}
            </figcaption>
          )}
        </figure>
      )
    }

    return null
  })
}

export default async function ArticleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { articles, projects, siteSettings } = await getPortfolioContent()
  const article = articles.find((item) => item.slug === slug)

  if (!article) {
    return notFound()
  }

  const headings: TocHeading[] = article.blocks
    .filter((block): block is Extract<ArticleBlock, { type: 'heading' }> => block.type === 'heading')
    .map((heading) => ({
      id: heading.id,
      text: heading.text,
      level: heading.level,
    }))

  const relatedProject = article.relatedProjectSlug
    ? projects.find((project) => project.slug === article.relatedProjectSlug)
    : undefined

  const relatedArticles = articles
    .filter((candidate) => candidate.slug !== article.slug)
    .map((candidate) => ({
      article: candidate,
      overlap: candidate.tags.filter((tag) => article.tags.includes(tag)).length,
    }))
    .sort((a, b) => b.overlap - a.overlap)
    .slice(0, 2)
    .map((entry) => entry.article)

  const articleJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedDate || undefined,
    author: {
      '@type': 'Person',
      name: article.author || siteSettings.name,
    },
    keywords: article.tags.join(', '),
  }).replace(/</g, '\\u003c')

  return (
    <>
      <ReadingProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleJsonLd }} />

      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted transition hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" /> Back to articles
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {article.repoUrl && (
              <a
                href={article.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 font-mono text-xs font-medium text-text-main shadow-2xs transition hover:border-electric hover:text-primary"
              >
                <Code2 className="h-3.5 w-3.5 text-primary" /> Reference Repository
              </a>
            )}
            {relatedProject && (
              <Link
                href={`/projects/${relatedProject.slug}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-primary/25 bg-surface px-3 py-1.5 font-mono text-xs font-medium text-primary transition hover:border-electric"
              >
                <FolderGit2 className="h-3.5 w-3.5 text-cyan" /> Related Case Study
              </Link>
            )}
          </div>
        </div>

        <header className="mb-10 overflow-hidden rounded-2xl border border-border bg-white shadow-xs">
          <VisualCover
            src={article.coverImage}
            alt={article.title}
            category={article.category}
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="h-56 sm:h-64"
            priority
          />

          <div className="space-y-6 p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-primary/20 bg-surface px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                {article.category}
              </span>
              {article.publishedDate && (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                  <Calendar className="h-3.5 w-3.5 text-electric" />
                  <time dateTime={article.publishedDate}>{formatDisplayDate(article.publishedDate)}</time>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                <Clock className="h-3.5 w-3.5 text-cyan" /> {article.readingTime} min read
              </span>
            </div>

            <h1 className="max-w-4xl text-3xl font-bold tracking-tight text-text-main sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              {article.title}
            </h1>

            <p className="max-w-3xl text-lg leading-7 text-text-muted">{article.excerpt}</p>

            <div className="flex flex-col justify-between gap-4 border-t border-border pt-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/25 bg-surface text-primary">
                  <User className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-text-main">{article.author}</div>
                  <div className="font-mono text-xs text-text-muted">
                    {article.authorRole || siteSettings.professionalTitle}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </header>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_270px]">
          <div>
            <TableOfContents headings={headings} variant="mobile" />

            <article className="rounded-2xl border border-border bg-white p-6 shadow-xs sm:p-8 lg:p-10">
              <div className="max-w-none">{renderBlocks(article.blocks, article.content)}</div>
            </article>
          </div>

          <TableOfContents headings={headings} variant="desktop" />
        </div>

        {relatedArticles.length > 0 && (
          <section className="mt-16 border-t border-border pt-12">
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">Continue Reading</p>
                <h2 className="text-2xl font-bold text-text-main">Related engineering notes</h2>
              </div>
              <Link
                href="/articles"
                className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-primary transition hover:text-cyan"
              >
                All Articles <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {relatedArticles.map((item) => (
                <Link
                  key={item.slug}
                  href={`/articles/${item.slug}`}
                  className="group rounded-2xl border border-border bg-white p-6 shadow-xs transition hover:border-electric/50 hover:shadow-md"
                >
                  <div className="mb-3 flex items-center justify-between font-mono text-[11px]">
                    <span className="font-semibold uppercase tracking-[0.14em] text-primary">{item.category}</span>
                    <span className="text-text-muted">{item.readingTime} min read</span>
                  </div>
                  <h3 className="text-lg font-bold text-text-main transition group-hover:text-primary">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-6 text-text-muted">{item.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  )
}
