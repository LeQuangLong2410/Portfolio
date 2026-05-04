import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { GitHubRepo, Project } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
}

export function mapRepoToProject(repo: GitHubRepo): Project {
  return {
    id: repo.id,
    name: formatProjectName(repo.name),
    description: repo.description || 'A project by Le Quang Long',
    url: repo.html_url,
    demo: repo.homepage || undefined,
    language: repo.language || 'Unknown',
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    topics: repo.topics || [],
    updatedAt: repo.updated_at,
  }
}

export function formatProjectName(name: string): string {
  return name
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (l) => l.toUpperCase())
}

export const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Python: '#3572a5',
  Java: '#b07219',
  PHP: '#4f5d95',
  Vue: '#41b883',
  React: '#61dafb',
  Unknown: '#6e7681',
}

export function getLanguageColor(language: string): string {
  return LANGUAGE_COLORS[language] || '#6e7681'
}

export async function fetchGitHubRepos(username: string): Promise<Project[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
      {
        next: { revalidate: 3600 },
        headers: {
          Accept: 'application/vnd.github.v3+json',
        },
      }
    )

    if (!res.ok) throw new Error('Failed to fetch repos')

    const repos: GitHubRepo[] = await res.json()
    return repos
      .filter((r) => !r.fork && !r.private)
      .map(mapRepoToProject)
      .slice(0, 12)
  } catch {
    return getFallbackProjects()
  }
}

export function getFallbackProjects(): Project[] {
  return [
    {
      id: 1,
      name: 'Car Dealer',
      description: 'A modern car dealer website with dynamic listings, search filters, and responsive UI built with HTML, CSS, and JavaScript.',
      url: 'https://github.com/LeQuangLong2410/Project/tree/main/Car%20Dealer',
      language: 'JavaScript',
      stars: 0,
      forks: 0,
      topics: ['html', 'css', 'javascript', 'responsive'],
      updatedAt: new Date().toISOString(),
      featured: true,
    },
    {
      id: 2,
      name: 'Individual Project',
      description: 'A personal project demonstrating frontend development skills with clean UI and interactive components.',
      url: 'https://github.com/LeQuangLong2410/Project/tree/main/Individual_Project',
      language: 'CSS',
      stars: 0,
      forks: 0,
      topics: ['html', 'css', 'javascript'],
      updatedAt: new Date().toISOString(),
      featured: true,
    },
    {
      id: 3,
      name: 'Portfolio Website',
      description: 'Personal portfolio with 3D animations, GitHub integration, and a futuristic developer-focused design system.',
      url: 'https://github.com/LeQuangLong2410',
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      topics: ['nextjs', 'typescript', 'tailwindcss', 'threejs'],
      updatedAt: new Date().toISOString(),
      featured: true,
    },
  ]
}
