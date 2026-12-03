export type SiteSettings = {
  name: string
  professionalTitle: string
  shortTagline: string
  longIntroduction: string
  email: string
  phone?: string
  location: string
  availabilityStatus: string
  profileImage?: string
  profileImages?: string[]
  github: string
  gitlab: string
  linkedin: string
  resumeUrl: string
  seoTitle: string
  seoDescription: string
  ogImage?: string
}

export type SocialLink = {
  label: string
  href: string
  type: 'github' | 'gitlab' | 'linkedin' | 'email' | 'resume'
}

export type SkillCategory = {
  name: string
  icon: string
  skills: string[]
}

export type Experience = {
  company: string
  role: string
  context?: string
  period: string
  location: string
  current?: boolean
  description: string
  responsibilities: string[]
  technologies: string[]
}

export type Project = {
  title: string
  slug: string
  category: string
  status: string
  shortDescription: string
  description: string
  technologies: string[]
  coverImage: string
  gallery: string[]
  githubUrl?: string
  gitlabUrl?: string
  liveUrl?: string
  documentationUrl?: string
  problem: string[]
  objectives: string[]
  architecture: string[]
  infrastructure: string[]
  deployment: string[]
  cicd: string[]
  security: string[]
  observability: string[]
  troubleshooting: string[]
  lessonsLearned: string[]
}

export type ArticleBlock =
  | {
      type: 'heading'
      level: 2 | 3
      id: string
      text: string
    }
  | {
      type: 'paragraph'
      text: string
    }
  | {
      type: 'list'
      ordered?: boolean
      items: string[]
    }
  | {
      type: 'code'
      language: string
      filename?: string
      code: string
    }
  | {
      type: 'callout'
      variant: 'note' | 'tip' | 'warning'
      title: string
      text: string
    }
  | {
      type: 'image'
      url: string
      alt?: string
      caption?: string
    }

export type Article = {
  title: string
  slug: string
  category: string
  excerpt: string
  coverImage: string
  author: string
  authorRole?: string
  publishedDate: string
  readingTime: number
  tags: string[]
  repoUrl?: string
  relatedProjectSlug?: string
  blocks: ArticleBlock[]
  content: string[]
}

export type OpenSourceRepo = {
  name: string
  description: string
  url: string
  platform: 'GitHub' | 'GitLab'
  category: string
  topics: string[]
}

export type EducationItem = {
  degree: string
  institution: string
  period: string
  score: string
}

export type CertificationItem = {
  title: string
  issuer: string
  summary: string
}

export type CommunityItem = {
  category: string
  title: string
  details: string
}

export type ProcessStage = {
  title: string
  description: string
}
