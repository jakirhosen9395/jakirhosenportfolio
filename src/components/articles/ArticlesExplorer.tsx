'use client'

import Link from 'next/link'
import { ArrowRight, Calendar, Clock, Search, User } from 'lucide-react'
import { useMemo, useState } from 'react'
import VisualCover from '@/components/shared/VisualCover'
import { formatDisplayDate } from '@/lib/utils'
import type { Article } from '@/types/portfolio'

export default function ArticlesExplorer({ articles }: { articles: Article[] }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [query, setQuery] = useState('')

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.category).filter(Boolean)))
    return ['All', ...unique]
  }, [articles])

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return articles.filter((article) => {
      const categoryMatch = selectedCategory === 'All' || article.category === selectedCategory
      if (!categoryMatch) return false
      if (!normalized) return true
      return (
        article.title.toLowerCase().includes(normalized) ||
        article.excerpt.toLowerCase().includes(normalized) ||
        article.tags.some((t) => t.toLowerCase().includes(normalized))
      )
    })
  }, [articles, selectedCategory, query])

  const [featuredArticle, ...remainingArticles] = filtered

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter articles by category">
          {categories.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs transition ${
                  active
                    ? 'bg-primary font-semibold text-white shadow-2xs'
                    : 'border border-border bg-white text-text-muted hover:border-electric hover:text-primary'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search topics or tags..."
            aria-label="Search articles"
            className="w-full rounded-lg border border-border bg-white py-2 pl-9 pr-3 text-sm text-text-main placeholder:text-text-muted/70 focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border bg-white p-12 text-center shadow-xs">
          <p className="text-lg font-semibold text-text-main">No articles match your filter.</p>
          <p className="mt-2 text-sm text-text-muted">Try clearing the search query or switching to All categories.</p>
        </div>
      ) : (
        <>
          {featuredArticle && (
            <article className="group overflow-hidden rounded-2xl border border-border bg-white shadow-xs transition hover:border-electric/50 hover:shadow-md">
              <div className="grid lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <VisualCover
                    src={featuredArticle.coverImage}
                    alt={featuredArticle.title}
                    category={featuredArticle.category}
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="h-64 lg:h-full lg:border-b-0 lg:border-r"
                    priority
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                  <div>
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-primary/20 bg-surface px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                        Featured • {featuredArticle.category}
                      </span>
                      {featuredArticle.publishedDate && (
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                          <Calendar className="h-3.5 w-3.5 text-electric" /> {formatDisplayDate(featuredArticle.publishedDate)}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                        <Clock className="h-3.5 w-3.5 text-cyan" /> {featuredArticle.readingTime} min read
                      </span>
                    </div>

                    <h2 className="text-2xl font-bold tracking-tight text-text-main transition group-hover:text-primary sm:text-3xl">
                      <Link href={`/articles/${featuredArticle.slug}`}>{featuredArticle.title}</Link>
                    </h2>

                    <p className="mt-4 text-base leading-7 text-text-muted">{featuredArticle.excerpt}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {featuredArticle.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                    <div className="inline-flex items-center gap-2 text-xs text-text-muted">
                      <User className="h-3.5 w-3.5 text-primary" />
                      <span className="font-medium text-text-main">{featuredArticle.author}</span>
                    </div>
                    <Link
                      href={`/articles/${featuredArticle.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition hover:text-cyan"
                    >
                      Read Engineering Note <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          )}

          {remainingArticles.length > 0 && (
            <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
              {remainingArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-xs transition hover:border-electric/50 hover:shadow-md"
                >
                  <VisualCover
                    src={article.coverImage}
                    alt={article.title}
                    category={article.category}
                    sizes="(max-width: 1280px) 50vw, 400px"
                    className="h-48"
                  />

                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="font-semibold uppercase tracking-[0.14em] text-primary">{article.category}</span>
                      <span className="inline-flex items-center gap-1 text-text-muted">
                        <Clock className="h-3 w-3 text-cyan" /> {article.readingTime} min read
                      </span>
                    </div>

                    <h2 className="text-xl font-bold leading-snug text-text-main transition group-hover:text-primary">
                      <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                    </h2>

                    <p className="mt-3 flex-1 text-sm leading-6 text-text-muted">{article.excerpt}</p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {article.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-text-muted">
                      <span>{formatDisplayDate(article.publishedDate) || article.author}</span>
                      <Link
                        href={`/articles/${article.slug}`}
                        className="inline-flex items-center gap-1 font-semibold text-primary transition hover:text-cyan"
                      >
                        Read <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
