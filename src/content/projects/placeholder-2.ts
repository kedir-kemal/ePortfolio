import { PH } from '../placeholder'
import type { Project } from './types'

export const placeholder2: Project = {
  slug: 'placeholder-project-2',
  title: PH('project 2 title'),
  summary: PH('one or two sentences about this project'),
  status: 'Placeholder',
  tags: ['Placeholder'],
  seed: 17,
  overview: PH('project overview'),
  technologies: [PH('technologies used')],
}
