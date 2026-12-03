import { cache } from 'react'
import { groq } from 'next-sanity'
import {
  articles as fallbackArticles,
  experiences as fallbackExperiences,
  projects as fallbackProjects,
  siteSettings as fallbackSiteSettings,
  skillCategories as fallbackSkillCategories,
} from '@/lib/site-data'
import { slugifyHeading } from '@/lib/utils'
import type { Article, ArticleBlock, Experience, Project, SkillCategory, SiteSettings } from '@/types/portfolio'
import { client } from './client'
import { urlForImage } from './image'

const portfolioQuery = groq`{
  "settings": *[_type == "siteSettings"][0]{
    name, professionalTitle, shortTagline, longIntroduction, email, location, availabilityStatus,
    github, gitlab, linkedin, seoTitle, seoDescription,
    "profileImage": profileImage,
    "profileImages": profileImages,
    "ogImage": ogImage,
    "resumeUrl": resumeUrl.asset->url
  },
  "experiences": *[_type == "experience"] | order(order asc, startDate desc),
  "skills": *[_type == "skill"] | order(category asc, name asc),
  "projects": *[_type == "project"] | order(date desc, title asc){
    ...,
    "slug": slug.current,
    "coverImage": coverImage,
    "gallery": gallery,
    "architectureDiagram": architectureDiagram
  },
  "articles": *[_type == "article"] | order(publishedDate desc){
    ...,
    "slug": slug.current,
    "coverImage": coverImage,
    "content": content,
    "relatedProjectSlug": relatedProjects[0]->slug.current
  }
}`

type RawImage = { _type?: string; alt?: string; asset?: { _ref?: string; _type?: 'reference' } }
type RawBlock = {
  _type?: string
  style?: string
  listItem?: string
  children?: Array<{ text?: string; marks?: string[] }>
  markDefs?: Array<{ _key?: string; _type?: string; href?: string }>
  language?: string
  filename?: string
  code?: string
  variant?: string
  title?: string
  text?: string
  asset?: { _ref?: string; _type?: 'reference' }
  alt?: string
}
type RawSettings = Partial<SiteSettings> & {
  profileImage?: RawImage
  profileImages?: RawImage[]
  ogImage?: RawImage
  resumeUrl?: string
}
type RawExperience = {
  company?: string
  position?: string
  employmentType?: string
  startDate?: string
  endDate?: string
  currentlyWorking?: boolean
  location?: string
  environment?: string
  summary?: string
  responsibilities?: string[]
  technologies?: string[]
}
type RawSkill = { name?: string; category?: string; icon?: string; proficiency?: string }
type RawProject = Omit<
  Partial<Project>,
  | 'coverImage'
  | 'gallery'
  | 'problem'
  | 'objectives'
  | 'architecture'
  | 'infrastructure'
  | 'deployment'
  | 'cicd'
  | 'security'
  | 'observability'
  | 'troubleshooting'
  | 'lessonsLearned'
> & {
  coverImage?: RawImage
  gallery?: RawImage[]
  architectureDiagram?: RawImage
  problem?: RawBlock[]
  objectives?: RawBlock[]
  architecture?: RawBlock[]
  infrastructure?: RawBlock[]
  deployment?: RawBlock[]
  cicd?: RawBlock[]
  security?: RawBlock[]
  observability?: RawBlock[]
  troubleshooting?: RawBlock[]
  lessonsLearned?: RawBlock[]
}
type RawArticle = Omit<Partial<Article>, 'coverImage' | 'content' | 'blocks'> & {
  coverImage?: RawImage
  content?: RawBlock[]
  relatedProjectSlug?: string
}
type RawContent = {
  settings?: RawSettings
  experiences?: RawExperience[]
  skills?: RawSkill[]
  projects?: RawProject[]
  articles?: RawArticle[]
}

const imageUrl = (image?: RawImage) => (image?.asset?._ref ? urlForImage(image).width(1600).url() : undefined)

const blockText = (blocks?: RawBlock[]) =>
  blocks
    ?.map((block) => block.children?.map((child) => child.text ?? '').join('') ?? '')
    .filter((value): value is string => Boolean(value.trim())) ?? []

function mapSettings(settings?: RawSettings): SiteSettings {
  return {
    ...fallbackSiteSettings,
    name: settings?.name || fallbackSiteSettings.name,
    professionalTitle: settings?.professionalTitle || fallbackSiteSettings.professionalTitle,
    shortTagline: settings?.shortTagline || fallbackSiteSettings.shortTagline,
    longIntroduction: settings?.longIntroduction || fallbackSiteSettings.longIntroduction,
    email: settings?.email || fallbackSiteSettings.email,
    phone: settings?.phone || fallbackSiteSettings.phone,
    location: settings?.location || fallbackSiteSettings.location,
    availabilityStatus: settings?.availabilityStatus || fallbackSiteSettings.availabilityStatus,
    github: settings?.github || fallbackSiteSettings.github,
    gitlab: settings?.gitlab || fallbackSiteSettings.gitlab,
    linkedin: settings?.linkedin || fallbackSiteSettings.linkedin,
    seoTitle: settings?.seoTitle || fallbackSiteSettings.seoTitle,
    seoDescription: settings?.seoDescription || fallbackSiteSettings.seoDescription,
    profileImage: imageUrl(settings?.profileImage) ?? fallbackSiteSettings.profileImage,
    profileImages:
      settings?.profileImages?.map(imageUrl).filter((value): value is string => Boolean(value)) ??
      fallbackSiteSettings.profileImages,
    ogImage: imageUrl(settings?.ogImage) ?? fallbackSiteSettings.ogImage,
    resumeUrl: settings?.resumeUrl || fallbackSiteSettings.resumeUrl,
  }
}

function mapExperience(experience: RawExperience): Experience {
  const formatMonthYear = (dateStr?: string) => {
    if (!dateStr) return ''
    const parsed = new Date(dateStr)
    if (Number.isNaN(parsed.getTime())) return dateStr
    return parsed.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })
  }

  const start = formatMonthYear(experience.startDate)
  const end = experience.currentlyWorking ? 'Present' : formatMonthYear(experience.endDate)

  return {
    company: experience.company ?? '',
    role: experience.position ?? '',
    context: experience.environment || experience.employmentType || undefined,
    period: [start, end].filter(Boolean).join(' – '),
    location: experience.location ?? '',
    current: Boolean(experience.currentlyWorking),
    description: experience.summary ?? '',
    responsibilities: experience.responsibilities ?? [],
    technologies: experience.technologies ?? [],
  }
}

function mapProject(project: RawProject): Project {
  return {
    title: project.title ?? '',
    slug: project.slug ?? '',
    category: project.category ?? 'Infrastructure',
    status: project.status ?? 'Production',
    shortDescription: project.shortDescription ?? '',
    description: project.description ?? '',
    technologies: project.technologies ?? [],
    coverImage: imageUrl(project.coverImage) ?? '',
    gallery: project.gallery?.map(imageUrl).filter((value): value is string => Boolean(value)) ?? [],
    githubUrl: project.githubUrl,
    gitlabUrl: project.gitlabUrl,
    liveUrl: project.liveUrl,
    documentationUrl: project.documentationUrl,
    problem: blockText(project.problem),
    objectives: blockText(project.objectives),
    architecture: blockText(project.architecture),
    infrastructure: blockText(project.infrastructure),
    deployment: blockText(project.deployment),
    cicd: blockText(project.cicd),
    security: blockText(project.security),
    observability: blockText(project.observability),
    troubleshooting: blockText(project.troubleshooting),
    lessonsLearned: blockText(project.lessonsLearned),
  }
}

function formatPortableTextSpan(block: RawBlock): string {
  if (!block.children?.length) return ''
  return block.children
    .map((child) => {
      const text = child.text ?? ''
      if (!text) return ''
      if (child.marks?.includes('code')) return `\`${text}\``
      if (child.marks?.includes('strong')) return `**${text}**`
      return text
    })
    .join('')
}

function mapArticleBlocks(rawBlocks?: RawBlock[]): { blocks: ArticleBlock[]; plainContent: string[] } {
  if (!rawBlocks?.length) return { blocks: [], plainContent: [] }

  const blocks: ArticleBlock[] = []
  const plainContent: string[] = []
  let activeList: { ordered: boolean; items: string[] } | null = null

  const flushList = () => {
    if (activeList && activeList.items.length > 0) {
      blocks.push({ type: 'list', ordered: activeList.ordered, items: activeList.items })
    }
    activeList = null
  }

  for (const raw of rawBlocks) {
    if (raw._type === 'codeBlock' && raw.code) {
      flushList()
      blocks.push({
        type: 'code',
        language: raw.language || 'bash',
        filename: raw.filename || undefined,
        code: raw.code,
      })
      continue
    }

    if (raw._type === 'callout' && raw.text) {
      flushList()
      const variant = raw.variant === 'warning' || raw.variant === 'tip' ? raw.variant : 'note'
      blocks.push({
        type: 'callout',
        variant,
        title: raw.title || (variant === 'warning' ? 'Operational Caution' : variant === 'tip' ? 'Engineering Tip' : 'Note'),
        text: raw.text,
      })
      continue
    }

    if (raw._type === 'image') {
      flushList()
      const url = imageUrl(raw)
      if (url) {
        blocks.push({ type: 'image', url, alt: raw.alt })
      }
      continue
    }

    const text = formatPortableTextSpan(raw).trim()
    if (!text) continue

    if (raw.listItem) {
      const ordered = raw.listItem === 'number'
      if (!activeList || activeList.ordered !== ordered) {
        flushList()
        activeList = { ordered, items: [] }
      }
      activeList.items.push(text)
      plainContent.push(text)
      continue
    }

    flushList()

    if (raw.style === 'h2' || raw.style === 'h3') {
      const plain = raw.children?.map((c) => c.text ?? '').join('').trim() ?? text
      blocks.push({
        type: 'heading',
        level: raw.style === 'h3' ? 3 : 2,
        id: slugifyHeading(plain),
        text: plain,
      })
      plainContent.push(plain)
      continue
    }

    blocks.push({ type: 'paragraph', text })
    plainContent.push(text)
  }

  flushList()
  return { blocks, plainContent }
}

function mapArticle(article: RawArticle): Article {
  const { blocks, plainContent } = mapArticleBlocks(article.content)
  return {
    title: article.title ?? '',
    slug: article.slug ?? '',
    category: article.category ?? article.tags?.[0] ?? 'Engineering',
    excerpt: article.excerpt ?? '',
    coverImage: imageUrl(article.coverImage) ?? '',
    author: article.author ?? fallbackSiteSettings.name,
    authorRole: fallbackSiteSettings.professionalTitle,
    publishedDate: article.publishedDate ?? '',
    readingTime: article.readingTime ?? Math.max(3, Math.ceil(plainContent.join(' ').split(/\s+/).length / 180)),
    tags: article.tags ?? [],
    repoUrl: article.repoUrl,
    relatedProjectSlug: article.relatedProjectSlug,
    blocks,
    content: plainContent,
  }
}

export const getPortfolioContent = cache(async () => {
  if (!client || !client.config().projectId) {
    return {
      siteSettings: fallbackSiteSettings,
      experiences: fallbackExperiences,
      skillCategories: fallbackSkillCategories,
      projects: fallbackProjects,
      articles: fallbackArticles,
    }
  }

  try {
    const content = await client.fetch<RawContent>(
      portfolioQuery,
      {},
      { next: { revalidate: 60, tags: ['portfolio-content'] } },
    )

    const skills = content.skills?.reduce<SkillCategory[]>((categories, skill) => {
      const category = skill.category ?? 'Other'
      const existing = categories.find((item) => item.name === category)
      if (existing) existing.skills.push(skill.name ?? '')
      else categories.push({ name: category, icon: skill.icon ?? 'Server', skills: [skill.name ?? ''] })
      return categories
    }, [])

    return {
      siteSettings: mapSettings(content.settings),
      experiences: content.experiences?.length ? content.experiences.map(mapExperience) : fallbackExperiences,
      skillCategories: skills?.length ? skills : fallbackSkillCategories,
      projects: content.projects?.length ? content.projects.map(mapProject) : fallbackProjects,
      articles: content.articles?.length ? content.articles.map(mapArticle) : fallbackArticles,
    }
  } catch {
    return {
      siteSettings: fallbackSiteSettings,
      experiences: fallbackExperiences,
      skillCategories: fallbackSkillCategories,
      projects: fallbackProjects,
      articles: fallbackArticles,
    }
  }
})
