import ArticlesSection from '@/components/sections/ArticlesSection'
import ContactSection from '@/components/sections/ContactSection'
import ExperienceSection from '@/components/sections/ExperienceSection'
import HeroSection from '@/components/sections/HeroSection'
import HighlightsSection from '@/components/sections/HighlightsSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import { getPortfolioContent } from '@/sanity/lib/content'

export default async function Home() {
  const { siteSettings, experiences, projects, articles } = await getPortfolioContent()

  return (
    <main>
      <HeroSection settings={siteSettings} />
      <HighlightsSection />
      <ProjectsSection projects={projects} />
      <ExperienceSection experiences={experiences} compact />
      <ArticlesSection articles={articles} />
      <ContactSection settings={siteSettings} />
    </main>
  )
}
