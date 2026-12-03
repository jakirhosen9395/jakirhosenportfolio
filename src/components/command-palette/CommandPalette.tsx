'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Award,
  BookOpen,
  BriefcaseBusiness,
  Command,
  Download,
  FileCode2,
  FolderGit2,
  Home,
  Layers,
  Mail,
  Search,
  User,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'

export type CommandPaletteItem = {
  id: string
  label: string
  hint: string
  href: string
  group: 'Navigation' | 'Projects' | 'Articles'
  icon: 'home' | 'user' | 'layers' | 'work' | 'project' | 'article' | 'code' | 'award' | 'resume' | 'mail'
}

const iconMap = {
  home: Home,
  user: User,
  layers: Layers,
  work: BriefcaseBusiness,
  project: FolderGit2,
  article: BookOpen,
  code: FileCode2,
  award: Award,
  resume: Download,
  mail: Mail,
}

const baseCommands: CommandPaletteItem[] = [
  { id: 'nav-home', label: 'Home', hint: 'Overview & Featured Work', href: '/', group: 'Navigation', icon: 'home' },
  { id: 'nav-about', label: 'About & Credentials', hint: 'Full CV, Skills, Repos & Education', href: '/about', group: 'Navigation', icon: 'user' },
  { id: 'nav-experience', label: 'Experience Timeline', hint: 'Career Progression', href: '/#experience', group: 'Navigation', icon: 'work' },
  { id: 'nav-projects', label: 'All Projects', hint: 'Architecture Case Studies', href: '/projects', group: 'Navigation', icon: 'project' },
  { id: 'nav-articles', label: 'Technical Articles', hint: 'Engineering Guides & Runbooks', href: '/articles', group: 'Navigation', icon: 'article' },
  { id: 'nav-opensource', label: 'Open Source Repositories', hint: 'GitHub & GitLab Portfolio', href: '/about#open-source', group: 'Navigation', icon: 'code' },
  { id: 'nav-credentials', label: 'Certifications & Education', hint: 'Credentials & Community', href: '/about#credentials', group: 'Navigation', icon: 'award' },
  { id: 'nav-resume', label: 'Resume / CV', hint: 'Open PDF Resume', href: '/resume', group: 'Navigation', icon: 'resume' },
  { id: 'nav-contact', label: 'Contact', hint: 'Send a Message', href: '/contact', group: 'Navigation', icon: 'mail' },
]

export default function CommandPalette({
  projects = [],
  articles = [],
}: {
  projects?: Array<{ title: string; slug: string; category: string }>
  articles?: Array<{ title: string; slug: string; category: string }>
}) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const allItems = useMemo<CommandPaletteItem[]>(() => {
    const projectItems: CommandPaletteItem[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      label: project.title,
      hint: project.category,
      href: `/projects/${project.slug}`,
      group: 'Projects',
      icon: 'project',
    }))

    const articleItems: CommandPaletteItem[] = articles.map((article) => ({
      id: `article-${article.slug}`,
      label: article.title,
      hint: article.category,
      href: `/articles/${article.slug}`,
      group: 'Articles',
      icon: 'article',
    }))

    return [...baseCommands, ...projectItems, ...articleItems]
  }, [projects, articles])

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return allItems
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(normalized) ||
        item.hint.toLowerCase().includes(normalized) ||
        item.group.toLowerCase().includes(normalized),
    )
  }, [allItems, query])

  const openPalette = () => {
    setQuery('')
    setActiveIndex(0)
    setOpen(true)
  }

  const closePalette = () => {
    setOpen(false)
    setQuery('')
    setActiveIndex(0)
  }

  useEffect(() => {
    const handleGlobalKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((prev) => {
          if (prev) {
            setQuery('')
            setActiveIndex(0)
            return false
          }
          setQuery('')
          setActiveIndex(0)
          return true
        })
      } else if (event.key === 'Escape') {
        setOpen(false)
        setQuery('')
        setActiveIndex(0)
      }
    }
    window.addEventListener('keydown', handleGlobalKey)
    return () => window.removeEventListener('keydown', handleGlobalKey)
  }, [])

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20)
    return () => window.clearTimeout(timer)
  }, [open])

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (filteredItems.length === 0) return

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((prev) => (prev + 1) % filteredItems.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      const selected = filteredItems[activeIndex]
      if (selected) {
        closePalette()
        router.push(selected.href)
      }
    }
  }

  return (
    <>
      <button
        type="button"
        aria-label="Open command palette"
        onClick={openPalette}
        className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs font-medium text-text-muted shadow-2xs transition hover:border-electric hover:text-primary"
      >
        <Command className="h-3.5 w-3.5" />
        <span className="hidden sm:inline font-mono text-[11px]">Ctrl K</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start justify-center bg-slate-900/35 px-4 pt-20 backdrop-blur-xs sm:pt-24"
            onClick={closePalette}
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.15 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-white shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label="Quick navigation command palette"
            >
              <div className="flex items-center gap-3 border-b border-border bg-surface px-4 py-3.5">
                <Search className="h-4 w-4 shrink-0 text-primary" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value)
                    setActiveIndex(0)
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Jump to section, project, or article..."
                  className="w-full bg-transparent text-sm text-text-main outline-none placeholder:text-text-muted/70"
                  aria-label="Search navigation, projects, and articles"
                />
                <button
                  type="button"
                  onClick={closePalette}
                  className="rounded-md border border-border bg-white p-1 text-text-muted transition hover:text-text-main"
                  aria-label="Close command palette"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-[400px] overflow-y-auto p-2">
                {filteredItems.length === 0 ? (
                  <p className="px-4 py-8 text-center text-sm text-text-muted">
                    No matching sections, projects, or articles found.
                  </p>
                ) : (
                  filteredItems.map((item, idx) => {
                    const Icon = iconMap[item.icon]
                    const isActive = idx === activeIndex
                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={closePalette}
                        className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition ${
                          isActive ? 'bg-surface text-primary' : 'text-text-main hover:bg-surface/70'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                              isActive
                                ? 'border-electric/40 bg-white text-primary'
                                : 'border-border bg-surface text-text-muted'
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <div className="truncate text-sm font-medium">{item.label}</div>
                            <div className="truncate font-mono text-[11px] text-text-muted">{item.hint}</div>
                          </div>
                        </div>
                        <span className="shrink-0 rounded border border-border bg-surface px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-text-muted">
                          {item.group}
                        </span>
                      </Link>
                    )
                  })
                )}
              </div>

              <div className="flex items-center justify-between border-t border-border bg-surface px-4 py-2 font-mono text-[11px] text-text-muted">
                <span>↑↓ Navigate • ↵ Open</span>
                <span>ESC Close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
