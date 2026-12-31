import { fieldBoundary } from './field-boundary-ethiopia'
import { mapEthiopia } from './map-ethiopia'
import { agroWatch } from './agrowatch'
import { guder } from './guder-soil-erosion'
import { easternNile } from './eastern-nile-webgis'
import { demResolution } from './dem-resolution'
import type { Project } from './types'

export const projects: Project[] = [fieldBoundary, mapEthiopia, agroWatch, guder, easternNile, demResolution]
export type { Project }
