'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FileText, Menu, Terminal, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import CommandPalette from '@/components/command-palette/CommandPalette'
import type { SiteSettings } from '@/types/portfolio'

const navLinks = [
  { name: 'Home', href: '/', exact: true },
  { name: 'About', href: '/about', matchPrefix: '/about' },
  { name: 'Projects', href: '/projects', matchPrefix: '/projects' },
  { name: 'Articles', href: '/articles', matchPrefix: '/articles' },
  { name: 'Contact', href: '/contact', matchPrefix: '/contact' },
]

export default function Header({
  settings,
  projects = [],
  articles = [],
}: {
  settings: SiteSettings
  projects?: Array<{ title: string; slug: string; category: string }>
  articles?: Array<{ title: string; slug: string; category: string }>
}) {
  const pathname = usePathname()
  const [openPath, setOpenPath] = useState<string | null>(null)
  const open = openPath === pathname

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenPath(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5" aria-label={`${settings.name} home`}>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/25 bg-surface text-primary transition group-hover:border-primary">
            <Terminal className="h-4 w-4" />
          </div>
          <div className="font-mono text-sm font-semibold tracking-tight text-text-main">
            jakir<span className="text-primary">.devops</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive = link.exact
              ? pathname === link.href
              : link.matchPrefix
                ? pathname.startsWith(link.matchPrefix)
                : false
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition ${
                  isActive ? 'font-semibold text-primary' : 'text-text-muted hover:text-text-main'
                }`}
              >
                {link.name}
              </Link>
            )
          })}
          <div className="mx-1 h-4 w-px bg-border" />
          <a
            href="/resume"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 text-xs font-semibold text-text-main shadow-2xs transition hover:border-electric hover:bg-surface hover:text-primary"
          >
            <FileText className="h-3.5 w-3.5 text-cyan" />
            Resume
          </a>
          <CommandPalette projects={projects} articles={articles} />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <CommandPalette projects={projects} articles={articles} />
          <button
            type="button"
            onClick={() => setOpenPath((current) => (current === pathname ? null : pathname))}
            className="rounded-lg border border-border bg-white p-2 text-text-main transition hover:border-electric hover:text-primary"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-navigation" className="border-t border-border bg-white/95 backdrop-blur-xl md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4" aria-label="Mobile navigation">
            {navLinks.map((link) => {
              const isActive = link.exact
                ? pathname === link.href
                : link.matchPrefix
                  ? pathname.startsWith(link.matchPrefix)
                  : false
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpenPath(null)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-surface font-semibold text-primary'
                      : 'text-text-muted hover:bg-surface hover:text-text-main'
                  }`}
                >
                  {link.name}
                </Link>
              )
            })}
            <a
              href="/resume"
              onClick={() => setOpenPath(null)}
              className="mt-2 inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2.5 text-sm font-semibold text-text-main hover:border-electric hover:text-primary"
            >
              <FileText className="h-4 w-4 text-cyan" />
              Download Resume (PDF)
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
