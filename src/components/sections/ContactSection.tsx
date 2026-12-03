import Link from 'next/link'
import { ArrowRight, Code2, Mail, MapPin, Share2 } from 'lucide-react'
import ContactForm from '@/components/forms/ContactForm'
import type { SiteSettings } from '@/types/portfolio'

export default function ContactSection({ settings }: { settings: SiteSettings }) {
  return (
    <section id="contact" className="bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Contact
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-text-main sm:text-4xl">
              Let&apos;s build <span className="text-primary">reliable infrastructure.</span>
            </h2>
            <p className="mt-4 text-base leading-7 text-text-muted">
              Available for DevOps, Cloud Infrastructure, and Security Operations conversations.
            </p>

            <div className="mt-8 space-y-3">
              {settings.email && (
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 text-sm font-medium text-text-main shadow-2xs transition hover:border-electric hover:text-primary"
                >
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  <span className="truncate">{settings.email}</span>
                </a>
              )}

              {settings.location && (
                <div className="flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 text-sm text-text-muted shadow-2xs">
                  <MapPin className="h-4 w-4 shrink-0 text-cyan" />
                  <span>{settings.location}</span>
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                {settings.github && (
                  <a
                    href={settings.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-3.5 py-2 font-mono text-xs font-medium text-text-main shadow-2xs transition hover:border-electric hover:text-primary"
                  >
                    <Code2 className="h-3.5 w-3.5 text-primary" /> GitHub
                  </a>
                )}
                {settings.linkedin && (
                  <a
                    href={settings.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-3.5 py-2 font-mono text-xs font-medium text-text-main shadow-2xs transition hover:border-electric hover:text-primary"
                  >
                    <Share2 className="h-3.5 w-3.5 text-cyan" /> LinkedIn
                  </a>
                )}
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3.5 py-2 font-mono text-xs font-semibold text-primary shadow-2xs transition hover:border-electric"
                >
                  More Details <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
