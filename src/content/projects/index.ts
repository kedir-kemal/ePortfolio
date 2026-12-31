import { fieldBoundary } from './field-boundary-ethiopia'
import { mapEthiopia } from './map-ethiopia'
import { munsterAtlas } from './munster-atlas'
import { agroWatch } from './agrowatch'
import { guder } from './guder-soil-erosion'
import { easternNile } from './eastern-nile-webgis'
import { demResolution } from './dem-resolution'
import type { Project } from './types'

export const projects: Project[] = [fieldBoundary, mapEthiopia, agroWatch, munsterAtlas, guder, easternNile, demResolution]
export type { Project }
