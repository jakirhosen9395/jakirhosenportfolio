import Link from 'next/link'
import { Code2, FileText, Mail, MapPin, Share2 } from 'lucide-react'
import type { SiteSettings } from '@/types/portfolio'

export default function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-sm">
            <h3 className="font-mono text-base font-bold text-text-main">{settings.name}</h3>
            <p className="mt-1 font-mono text-xs font-medium text-primary">{settings.availabilityStatus}</p>
            <p className="mt-3 text-sm leading-6 text-text-muted">
              Cloud, Linux, Secrets Management, SIEM Security &amp; CI/CD Engineering.
            </p>
            {settings.location && (
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-text-muted">
                <MapPin className="h-3.5 w-3.5 text-cyan" />
                {settings.location}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-text-main">
                Explore
              </h4>
              <ul className="space-y-2.5 text-sm text-text-muted">
                <li><Link href="/about" className="transition hover:text-primary">About &amp; Credentials</Link></li>
                <li><Link href="/projects" className="transition hover:text-primary">Projects</Link></li>
                <li><Link href="/articles" className="transition hover:text-primary">Technical Articles</Link></li>
                <li><Link href="/contact" className="transition hover:text-primary">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-text-main">
                Connect
              </h4>
              <ul className="space-y-2.5 text-sm text-text-muted">
                {settings.github && (
                  <li>
                    <a href={settings.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-primary">
                      <Code2 className="h-3.5 w-3.5 text-primary" /> GitHub
                    </a>
                  </li>
                )}
                {settings.linkedin && (
                  <li>
                    <a href={settings.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-primary">
                      <Share2 className="h-3.5 w-3.5 text-cyan" /> LinkedIn
                    </a>
                  </li>
                )}
                {settings.email && (
                  <li>
                    <a href={`mailto:${settings.email}`} className="inline-flex items-center gap-2 transition hover:text-primary">
                      <Mail className="h-3.5 w-3.5 text-primary" /> Email
                    </a>
                  </li>
                )}
                <li>
                  <a href="/resume" className="inline-flex items-center gap-2 transition hover:text-primary">
                    <FileText className="h-3.5 w-3.5 text-cyan" /> Resume
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {settings.name}. All rights reserved.</p>
          <span className="font-mono text-[11px] font-medium text-primary">Built with Next.js &amp; Sanity</span>
        </div>
      </div>
    </footer>
  )
}
