import { finanzasModule } from '../features/finanzas/module'
import type { HubModule } from '../shared/modules/HubModule'

/** Registro de módulos: el menú, el inicio y las rutas salen de esta lista. */
export const modules: HubModule[] = [finanzasModule]
