'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Code2, Download, MapPin, Share2 } from 'lucide-react'
import type { SiteSettings } from '@/types/portfolio'

export default function HeroSection({ settings }: { settings: SiteSettings }) {
  const portraitSrc = settings.profileImage?.trim() || '/myphoto.png'

  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-[radial-gradient(ellipse_at_top_right,_rgba(6,182,212,0.09),_transparent_50%),radial-gradient(ellipse_at_bottom_left,_rgba(37,99,235,0.07),_transparent_52%),#FFFFFF]">
      <div className="engineering-grid absolute inset-0 opacity-80" aria-hidden="true" />

      <div className="relative mx-auto grid min-h-[80vh] max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.12fr_0.88fr] lg:px-8 lg:py-20">
        <div className="order-2 lg:order-1">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-surface px-3.5 py-1 font-mono text-xs font-medium text-primary">
              <span className="h-2 w-2 rounded-full bg-cyan" />
              {settings.availabilityStatus}
            </span>
            {settings.location && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                <MapPin className="h-3.5 w-3.5 text-electric" />
                {settings.location}
              </span>
            )}
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-text-main sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            {settings.name}
          </h1>

          <p className="mt-3 font-mono text-lg font-semibold text-primary sm:text-xl">
            {settings.professionalTitle} <span className="text-cyan">•</span> Cloud, Linux &amp; Security
          </p>

          <p className="mt-5 max-w-xl text-base leading-7 text-text-muted sm:text-lg">
            Designing resilient AWS and on-premises Linux infrastructure with HashiCorp Vault, Wazuh SIEM, Docker, Kubernetes, and automated CI/CD pipelines.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dark"
            >
              View Projects <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="/resume"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-5 py-3 text-sm font-semibold text-text-main shadow-2xs transition hover:border-electric hover:bg-surface hover:text-primary"
            >
              <Download className="h-4 w-4 text-cyan" /> Download Resume
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-border pt-6 text-sm">
            {settings.github && (
              <a
                href={settings.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs font-medium text-text-muted transition hover:text-primary"
              >
                <Code2 className="h-4 w-4 text-primary" />
                GitHub
              </a>
            )}
            {settings.linkedin && (
              <a
                href={settings.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs font-medium text-text-muted transition hover:text-primary"
              >
                <Share2 className="h-4 w-4 text-cyan" />
                LinkedIn
              </a>
            )}
          </div>
        </div>

        <motion.div
          initial={{ y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.45 }}
          className="order-1 flex justify-center lg:order-2 lg:justify-end"
        >
          <div className="relative w-full max-w-[350px] sm:max-w-[400px]">
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-24 w-24 rounded-2xl border border-cyan/35 bg-cyan/10"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 h-24 w-24 rounded-2xl border border-primary/25 bg-primary/10"
            />

            <div className="relative overflow-hidden rounded-2xl border border-border bg-white p-2 shadow-[0_20px_50px_rgba(15,23,42,0.10)]">
              <div className="overflow-hidden rounded-xl bg-surface">
                <Image
                  src={portraitSrc}
                  alt={`${settings.name} — ${settings.professionalTitle}`}
                  width={941}
                  height={896}
                  priority
                  sizes="(max-width: 768px) 90vw, 400px"
                  className="block h-auto w-full object-cover object-top"
                />
              </div>

              <div className="mt-2 flex items-center justify-between rounded-lg bg-surface px-3.5 py-2.5 font-mono text-xs">
                <span className="font-semibold text-text-main">{settings.name}</span>
                <span className="text-primary">DevOps Engineer-I</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
