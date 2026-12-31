export type ProjectStatus = 'In progress' | 'In development' | 'Published' | 'Professional work' | 'Research project' | 'Completed' | 'Planned' | 'Placeholder'
export type Project = {
  slug: string
  title: string
  summary: string
  status: ProjectStatus
  tags: string[]
  seed: number
  split?: boolean
  visual?: 'fields' | 'data' | 'erosion' | 'webgis' | 'terrain'
  thumbnail?: { src: string; alt: string; kind: 'project-image' | 'ai-illustration'; credit: string; source?: string }
  demo?: 'iou' | 'rusle'
  examples?: { title: string; code: string }[]
  overview?: string
  problem?: string
  objectives?: string[]
  methodology?: string[]
  technologies?: string[]
  dataSources?: string[]
  figures?: { caption: string; src?: string }[]
  results?: { status: 'Pending' | 'Preliminary' | 'Complete'; note?: string; highlights?: string[]; limitations?: string[] }
  github?: string
  docs?: string
  liveDemo?: string
  liveDemoLabel?: string
}
