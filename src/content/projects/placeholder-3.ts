import { PH } from '../placeholder'
import type { Project } from './types'

export const placeholder3: Project = {
  slug: 'placeholder-project-3',
  title: PH('project 3 title'),
  summary: PH('one or two sentences about this project'),
  status: 'Placeholder',
  tags: ['Placeholder'],
  seed: 24,
  overview: PH('project overview'),
  technologies: [PH('technologies used')],
}
