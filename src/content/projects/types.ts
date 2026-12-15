export type ProjectStatus = 'In progress' | 'Planned' | 'Placeholder'
export type Project = {
  slug: string
  title: string
  summary: string
  status: ProjectStatus
  tags: string[]
  seed: number
  split?: boolean
  overview?: string
  problem?: string
  objectives?: string[]
  methodology?: string[]
  technologies?: string[]
  dataSources?: string[]
  figures?: { caption: string; src?: string }[]
  results?: { status: 'Pending' | 'Complete'; note?: string }
  github?: string
  docs?: string
}
