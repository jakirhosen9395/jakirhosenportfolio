'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { processStages } from '@/lib/site-data'

export default function ProcessSection() {
  return (
    <section id="process" className="border-b border-border bg-background py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">/engineering_workflow</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From architecture design to reliable production operations.
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {processStages.map((stage, index) => (
            <motion.div
              key={stage.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              className="group relative rounded-xl border border-border bg-surface/65 p-5 transition hover:border-primary/50 hover:bg-surface"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                  0{index + 1}
                </span>
                {index < processStages.length - 1 && (
                  <ArrowRight className="hidden h-3.5 w-3.5 text-slate-500 xl:block" />
                )}
              </div>
              <h3 className="mb-2.5 font-mono text-base font-semibold text-white">{stage.title}</h3>
              <p className="text-sm leading-6 text-slate-300">{stage.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
