import type { Metadata } from 'next'
import AboutSection from '@/components/sections/AboutSection'
import CredentialsSection from '@/components/sections/CredentialsSection'
import ExperienceSection from '@/components/sections/ExperienceSection'
import OpenSourceSection from '@/components/sections/OpenSourceSection'
import SkillsSection from '@/components/sections/SkillsSection'
import { getPortfolioContent } from '@/sanity/lib/content'

export const metadata: Metadata = {
  title: 'About, Experience & Credentials',
  description:
    'Complete engineering background, work history, 13-domain DevOps technical stack, open-source repositories, certifications, and education of Md. Jakir Hosen.',
}

export default async function AboutPage() {
  const { siteSettings, experiences, skillCategories } = await getPortfolioContent()

  return (
    <main>
      <AboutSection settings={siteSettings} />
      <ExperienceSection experiences={experiences} compact={false} />
      <SkillsSection skillCategories={skillCategories} />
      <OpenSourceSection />
      <CredentialsSection />
    </main>
  )
}
