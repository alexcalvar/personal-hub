import { Wallet } from 'lucide-react'
import { lazy } from 'react'
import type { HubModule } from '../../shared/types/HubModule'

export const finanzasModule: HubModule = {
  id: 'finanzas',
  name: 'Finanzas',
  description: 'Ingresos, gastos y transacciones.',
  path: '/finanzas',
  icon: Wallet,
  color: '#2dd4bf',
  Screen: lazy(() => import('./pages/FinanzasPage')),
}
