import { calendarioModule } from '../modules/calendario'
import { finanzasModule } from '../modules/finanzas'
import type { HubModule } from '../shared/types/HubModule'

/** Registro de módulos: el menú, el inicio y las rutas salen de esta lista. */
export const modules: HubModule[] = [finanzasModule, calendarioModule]
