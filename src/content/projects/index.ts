import { fieldBoundary } from './field-boundary-ethiopia'
import { placeholder1 } from './placeholder-1'
import { placeholder2 } from './placeholder-2'
import { placeholder3 } from './placeholder-3'
import type { Project } from './types'

// To add a project: create a file in this folder exporting a Project, then add it to this list.
export const projects: Project[] = [fieldBoundary, placeholder1, placeholder2, placeholder3]
export type { Project }
