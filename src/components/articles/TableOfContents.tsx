'use client'

import { ChevronDown, ListTree } from 'lucide-react'
import { useEffect, useState } from 'react'

export type TocHeading = {
  id: string
  text: string
  level: 2 | 3
}

export default function TableOfContents({
  headings,
  variant = 'desktop',
}: {
  headings: TocHeading[]
  variant?: 'mobile' | 'desktop'
}) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? '')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (!headings.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0.1 },
    )

    for (const heading of headings) {
      const element = document.getElementById(heading.id)
      if (element) observer.observe(element)
    }

    return () => observer.disconnect()
  }, [headings])

  if (!headings.length) return null

  if (variant === 'mobile') {
    return (
      <div className="mb-6 rounded-xl border border-border bg-white shadow-2xs lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex w-full items-center justify-between px-4 py-3 text-left font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary"
        >
          <span className="inline-flex items-center gap-2">
            <ListTree className="h-4 w-4 text-cyan" /> Table of Contents
          </span>
          <ChevronDown className={`h-4 w-4 transition-transform ${mobileOpen ? 'rotate-180' : ''}`} />
        </button>

        {mobileOpen && (
          <nav aria-label="Article table of contents" className="border-t border-border px-4 py-3">
            <ul className="space-y-2 text-sm">
              {headings.map((heading) => (
                <li key={heading.id} className={heading.level === 3 ? 'pl-4' : ''}>
                  <a
                    href={`#${heading.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`block py-1 transition ${
                      activeId === heading.id ? 'font-semibold text-primary' : 'text-text-muted hover:text-text-main'
                    }`}
                  >
                    {heading.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    )
  }

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-24 rounded-2xl border border-border bg-white p-5 shadow-xs">
        <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          <ListTree className="h-4 w-4 text-cyan" />
          On This Page
        </div>
        <nav aria-label="Article table of contents">
          <ul className="space-y-1.5 border-l border-border">
            {headings.map((heading) => {
              const isActive = activeId === heading.id
              return (
                <li key={heading.id}>
                  <a
                    href={`#${heading.id}`}
                    className={`-ml-px block border-l-2 py-1.5 pr-2 text-sm leading-5 transition ${
                      heading.level === 3 ? 'pl-6' : 'pl-3.5'
                    } ${
                      isActive
                        ? 'border-primary font-semibold text-primary'
                        : 'border-transparent text-text-muted hover:border-electric/50 hover:text-text-main'
                    }`}
                  >
                    {heading.text}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </aside>
  )
}
