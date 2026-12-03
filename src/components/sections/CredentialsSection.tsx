import { Award, GraduationCap, Trophy, Users } from 'lucide-react'
import { certifications, communityItems, educationList } from '@/lib/site-data'

export default function CredentialsSection() {
  return (
    <section id="credentials" className="relative bg-background py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Credentials
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-text-main sm:text-4xl">
            Certifications, education, and community.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-white p-6 shadow-xs">
              <div className="mb-4 flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <Award className="h-4 w-4 text-cyan" />
                Certifications
              </div>
              <div className="space-y-4">
                {certifications.map((cert) => (
                  <div key={cert.title} className="rounded-xl border border-border bg-surface p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-text-main">{cert.title}</h3>
                      <span className="shrink-0 rounded border border-primary/20 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-primary">
                        {cert.issuer}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-text-muted">{cert.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-white p-6 shadow-xs">
              <div className="mb-4 flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <Trophy className="h-4 w-4 text-cyan" />
                Community &amp; Competitive Programming
              </div>
              <div className="space-y-4">
                {communityItems.map((item) => (
                  <div key={item.title} className="rounded-xl border border-border bg-surface p-4">
                    <div className="mb-1 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-text-muted">
                      <Users className="h-3.5 w-3.5 text-primary" />
                      {item.category}
                    </div>
                    <h3 className="font-semibold text-text-main">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-text-muted">{item.details}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-6 shadow-xs lg:col-span-7">
            <div className="mb-5 flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <GraduationCap className="h-4 w-4 text-cyan" />
              Education
            </div>
            <div className="space-y-4">
              {educationList.map((edu, index) => (
                <div
                  key={edu.degree}
                  className={`rounded-xl border p-5 ${
                    index === 0 ? 'border-primary/25 bg-surface' : 'border-border bg-surface/60'
                  }`}
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="text-base font-bold text-text-main sm:text-lg">{edu.degree}</h3>
                      <p className="mt-1 text-sm text-text-muted">{edu.institution}</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-start gap-1 sm:items-end">
                      <span className="font-mono text-xs font-medium text-primary">{edu.period}</span>
                      <span className="rounded border border-border bg-white px-2 py-0.5 font-mono text-xs font-medium text-text-main">
                        {edu.score}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
