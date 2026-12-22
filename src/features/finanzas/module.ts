import { Wallet } from 'lucide-react'
import { lazy } from 'react'
import type { HubModule } from '../../shared/modules/HubModule'

export const finanzasModule: HubModule = {
  id: 'finanzas',
  name: 'Finanzas',
  description: 'Ingresos, gastos y transacciones.',
  path: '/finanzas',
  icon: Wallet,
  color: '#0f766e',
  Screen: lazy(() => import('./FinanzasScreen')),
}
