import type { LucideIcon } from 'lucide-react'
import type { ComponentType, LazyExoticComponent } from 'react'

/** Contrato que cumple cada módulo del portal. */
export interface HubModule {
  /** Identificador único y estable */
  id: string
  name: string
  description: string
  /** Ruta base, p. ej. "/finanzas". El módulo gestiona lo que cuelgue de ella. */
  path: `/${string}`
  icon: LucideIcon
  /** Color CSS propio del módulo, usado en su tarjeta */
  color: string
  /** Pantalla raíz; su código se descarga al visitarla por primera vez */
  Screen: LazyExoticComponent<ComponentType>
}
