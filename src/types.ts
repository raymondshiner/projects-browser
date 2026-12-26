export type Project = {
  slug: string
  title: string
  blurb: string
  tags: string[]
  stack: string[]
  live_url: string | null
  repo_url: string | null
  screenshot_url: string | null
  type: 'Apps' | 'Websites' | 'Tools' | 'Archive'
  features: string[]
  details_md: string
  date: string
}
export type Registry = { built_at: string; projects: Project[] }
