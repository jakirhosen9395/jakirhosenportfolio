import type { Metadata } from 'next'
import './globals.css'
import CyanCursorTrail from '@/components/effects/CyanCursorTrail'
import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'
import LenisProvider from '@/components/providers/LenisProvider'
import { getPortfolioContent } from '@/sanity/lib/content'

export async function generateMetadata(): Promise<Metadata> {
  const { siteSettings } = await getPortfolioContent()
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://your-project.vercel.app'

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: siteSettings.seoTitle,
      template: `%s | ${siteSettings.name}`,
    },
    description: siteSettings.seoDescription,
    keywords: [
      'Md. Jakir Hosen',
      'DevOps Engineer',
      'AWS Infrastructure',
      'HashiCorp Vault',
      'Wazuh SIEM',
      'Kubernetes',
      'Docker',
      'GitLab CI/CD',
      'Linux Administration',
      'Observability',
    ],
    alternates: { canonical: siteUrl },
    openGraph: {
      title: siteSettings.seoTitle,
      description: siteSettings.seoDescription,
      url: siteUrl,
      siteName: siteSettings.name,
      type: 'website',
      images: siteSettings.ogImage ? [{ url: siteSettings.ogImage }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: siteSettings.seoTitle,
      description: siteSettings.seoDescription,
      images: siteSettings.ogImage ? [siteSettings.ogImage] : undefined,
    },
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { siteSettings, projects, articles } = await getPortfolioContent()
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://your-project.vercel.app'

  const personJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteSettings.name,
    jobTitle: siteSettings.professionalTitle,
    url: siteUrl,
    email: siteSettings.email ? `mailto:${siteSettings.email}` : undefined,
    address: siteSettings.location
      ? {
          '@type': 'PostalAddress',
          addressLocality: siteSettings.location,
        }
      : undefined,
    sameAs: [siteSettings.github, siteSettings.gitlab, siteSettings.linkedin].filter(Boolean),
  }).replace(/</g, '\\u003c')

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-text-main antialiased selection:bg-primary/40 selection:text-white">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd }} />
        <CyanCursorTrail />
        <LenisProvider>
          <div className="min-h-screen bg-background text-text-main">
            <Header
              settings={siteSettings}
              projects={projects.map((p) => ({ title: p.title, slug: p.slug, category: p.category }))}
              articles={articles.map((a) => ({ title: a.title, slug: a.slug, category: a.category }))}
            />
            <div className="pt-16">{children}</div>
            <Footer settings={siteSettings} />
          </div>
        </LenisProvider>
      </body>
    </html>
  )
}
