'use client'

import { CheckCircle2, Send } from 'lucide-react'
import { FormEvent, useState } from 'react'

export default function ContactForm({ className = '' }: { className?: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending')
    setError('')
    const form = new FormData(event.currentTarget)
    let response: Response
    try {
      response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(form.entries())),
      })
    } catch {
      setError('The message could not be sent. Please try again later.')
      setStatus('error')
      return
    }

    if (!response.ok) {
      const result = await response.json().catch(() => ({ error: 'The message could not be sent.' }))
      setError(result.error ?? 'The message could not be sent.')
      setStatus('error')
      return
    }

    event.currentTarget.reset()
    setStatus('success')
  }

  return (
    <form onSubmit={handleSubmit} className={`flex flex-col gap-4 ${className}`}>
      <div aria-hidden="true" className="hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-text-muted" htmlFor="contact-name">
          Name
          <input
            id="contact-name"
            name="name"
            required
            maxLength={100}
            className="rounded-lg border border-border bg-surface/60 px-4 py-3 font-sans text-sm text-text-main placeholder:text-text-muted/70 transition-colors focus:border-primary focus:bg-white focus:outline-none"
            placeholder="Your name"
          />
        </label>
        <label className="flex flex-col gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-text-muted" htmlFor="contact-email">
          Email
          <input
            id="contact-email"
            name="email"
            required
            type="email"
            maxLength={254}
            className="rounded-lg border border-border bg-surface/60 px-4 py-3 font-sans text-sm text-text-main placeholder:text-text-muted/70 transition-colors focus:border-primary focus:bg-white focus:outline-none"
            placeholder="you@company.com"
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-text-muted" htmlFor="contact-subject">
        Subject
        <input
          id="contact-subject"
          name="subject"
          required
          maxLength={160}
          className="rounded-lg border border-border bg-surface/60 px-4 py-3 font-sans text-sm text-text-main placeholder:text-text-muted/70 transition-colors focus:border-primary focus:bg-white focus:outline-none"
          placeholder="Infrastructure, DevOps role, or technical inquiry"
        />
      </label>

      <label className="flex flex-col gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-text-muted" htmlFor="contact-message">
        Message
        <textarea
          id="contact-message"
          name="message"
          required
          maxLength={5000}
          rows={5}
          className="resize-none rounded-lg border border-border bg-surface/60 px-4 py-3 font-sans text-sm text-text-main placeholder:text-text-muted/70 transition-colors focus:border-primary focus:bg-white focus:outline-none"
          placeholder="Share details about your infrastructure, team, or question..."
        />
      </label>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark disabled:cursor-wait disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {status === 'sending' ? 'Sending...' : 'Send Message'}
      </button>

      <div role="status" aria-live="polite" className="min-h-5 text-sm">
        {status === 'success' && (
          <p className="inline-flex items-center gap-2 font-medium text-primary">
            <CheckCircle2 className="h-4 w-4 text-cyan" /> Message sent successfully. I&apos;ll respond as soon as possible.
          </p>
        )}
        {status === 'error' && <p className="font-medium text-danger">{error}</p>}
      </div>
    </form>
  )
}
