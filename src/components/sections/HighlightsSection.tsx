import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Carousel from '@/components/shared/Carousel'
import { TechBadge } from '@/components/shared/TechLogo'
import { infraHighlights } from '@/lib/site-data'

export default function HighlightsSection() {
  return (
    <section id="capabilities" className="border-b border-border bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Core Capabilities
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-text-main sm:text-3xl">
              Focused infrastructure &amp; platform domains.
            </h2>
          </div>
          <Link
            href="/about#skills"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary transition hover:text-cyan"
          >
            Explore Full Stack <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <Carousel itemCount={infraHighlights.length} label="Core capabilities">
          {infraHighlights.map((item) => (
            <div
              key={item.title}
              className="flex w-[86%] shrink-0 snap-start flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-xs transition hover:border-electric/50 hover:shadow-md sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <div>
                <h3 className="text-base font-bold text-text-main">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-text-muted">{item.summary}</p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
                {item.tags.map((tag) => (
                  <TechBadge key={tag} name={tag} compact />
                ))}
              </div>
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  )
}
