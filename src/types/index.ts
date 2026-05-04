export interface GitHubRepo {
  id: number
  name: string
  full_name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  topics: string[]
  updated_at: string
  fork: boolean
  private: boolean
}

export interface Project {
  id: number
  name: string
  description: string
  url: string
  demo?: string
  language: string
  stars: number
  forks: number
  topics: string[]
  updatedAt: string
  featured?: boolean
}

export interface Skill {
  name: string
  level: number
  category: 'frontend' | 'tools' | 'other'
  icon?: string
}

export interface Experience {
  title: string
  company: string
  location: string
  period: string
  description: string[]
  technologies: string[]
  current?: boolean
}

export interface NavItem {
  label: string
  href: string
}

export type Theme = 'dark' | 'light'
