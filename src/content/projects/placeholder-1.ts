import { PH } from '../placeholder'
import type { Project } from './types'

export const placeholder1: Project = {
  slug: 'placeholder-project-1',
  title: PH('project 1 title'),
  summary: PH('one or two sentences about this project'),
  status: 'Placeholder',
  tags: ['Placeholder'],
  seed: 10,
  overview: PH('project overview'),
  technologies: [PH('technologies used')],
}
