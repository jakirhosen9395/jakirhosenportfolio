import type { Metadata } from 'next'
import { BriefcaseBusiness, Code2, Mail, MapPin, MessageSquare, Phone } from 'lucide-react'
import ContactForm from '@/components/forms/ContactForm'
import { getPortfolioContent } from '@/sanity/lib/content'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Md. Jakir Hosen for DevOps, cloud infrastructure, and platform engineering inquiries.',
}

export default async function ContactPage() {
  const { siteSettings } = await getPortfolioContent()

  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mb-12 max-w-2xl">
        <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">Contact</p>
        <h1 className="text-4xl font-bold tracking-tight text-text-main sm:text-5xl">
          Let&apos;s build reliable infrastructure.
        </h1>
        <p className="mt-4 text-lg leading-7 text-text-muted">
          Send a direct inquiry regarding DevOps engineering, cloud architecture, security monitoring, or collaboration.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          {siteSettings.email && (
            <div className="rounded-2xl border border-border bg-white p-5 shadow-xs">
              <div className="mb-2 flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
                <Mail className="h-4 w-4 text-primary" /> Email
              </div>
              <a href={`mailto:${siteSettings.email}`} className="text-base font-medium text-text-main transition hover:text-primary">
                {siteSettings.email}
              </a>
            </div>
          )}

          {siteSettings.phone && (
            <div className="rounded-2xl border border-border bg-white p-5 shadow-xs">
              <div className="mb-2 flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
                <Phone className="h-4 w-4 text-cyan" /> Phone
              </div>
              <a
                href={`tel:${siteSettings.phone.replace(/\s+/g, '')}`}
                className="text-base font-medium text-text-main transition hover:text-primary"
              >
                {siteSettings.phone}
              </a>
            </div>
          )}

          <div className="rounded-2xl border border-border bg-white p-5 shadow-xs">
            <div className="mb-2 flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
              <MapPin className="h-4 w-4 text-primary" /> Location
            </div>
            <p className="text-base font-medium text-text-main">{siteSettings.location}</p>
          </div>

          <div className="rounded-2xl border border-border bg-white p-5 shadow-xs">
            <div className="mb-2 flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
              <MessageSquare className="h-4 w-4 text-cyan" /> Status
            </div>
            <p className="text-base font-medium text-text-main">{siteSettings.availabilityStatus}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {siteSettings.github && (
              <a
                href={siteSettings.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 rounded-2xl border border-border bg-white p-4 text-sm font-medium text-text-main shadow-xs transition hover:border-electric hover:text-primary"
              >
                <Code2 className="h-4 w-4 text-primary" /> GitHub
              </a>
            )}
            {siteSettings.linkedin && (
              <a
                href={siteSettings.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 rounded-2xl border border-border bg-white p-4 text-sm font-medium text-text-main shadow-xs transition hover:border-electric hover:text-primary"
              >
                <BriefcaseBusiness className="h-4 w-4 text-cyan" /> LinkedIn
              </a>
            )}
          </div>
        </div>

        <ContactForm className="rounded-2xl border border-border bg-white p-6 shadow-xs sm:p-8" />
      </div>
    </main>
  )
}
