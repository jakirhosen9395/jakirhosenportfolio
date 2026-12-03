import Link from 'next/link'
import { ArrowRight, Calendar, Clock } from 'lucide-react'
import Carousel from '@/components/shared/Carousel'
import VisualCover from '@/components/shared/VisualCover'
import { formatDisplayDate } from '@/lib/utils'
import type { Article } from '@/types/portfolio'

export default function ArticlesSection({ articles }: { articles: Article[] }) {
  const featured = articles.slice(0, 4)

  return (
    <section id="articles" className="border-b border-border bg-background py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Technical Articles
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-text-main sm:text-3xl">
              Engineering notes &amp; architecture guides.
            </h2>
          </div>
          <Link
            href="/articles"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary transition hover:text-cyan"
          >
            Explore All Articles <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <Carousel itemCount={featured.length} label="Featured technical articles">
          {featured.map((article) => (
            <article
              key={article.slug}
              className="group flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-xs transition hover:border-electric/50 hover:shadow-md sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <VisualCover
                src={article.coverImage}
                alt={article.title}
                category={article.category}
                sizes="(max-width: 1280px) 50vw, 400px"
                className="h-44"
              />

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="font-semibold uppercase tracking-[0.14em] text-primary">{article.category}</span>
                  <span className="inline-flex items-center gap-1 text-text-muted">
                    <Clock className="h-3 w-3 text-cyan" /> {article.readingTime} min
                  </span>
                </div>

                <h3 className="text-lg font-bold leading-snug text-text-main transition group-hover:text-primary">
                  <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                </h3>

                <p className="mt-2.5 line-clamp-2 flex-1 text-sm leading-6 text-text-muted">{article.excerpt}</p>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-electric" />
                    {formatDisplayDate(article.publishedDate) || article.author}
                  </span>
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
        </Carousel>
      </div>
    </section>
  )
}
