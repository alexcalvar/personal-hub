import { CalendarDays } from 'lucide-react'
import { lazy } from 'react'
import type { HubModule } from '../../shared/types/HubModule'

export const calendarioModule: HubModule = {
  id: 'calendario',
  name: 'Calendario',
  description: 'Citas, eventos y recordatorios.',
  path: '/calendario',
  icon: CalendarDays,
  color: '#a78bfa',
  Screen: lazy(() => import('./pages/CalendarioPage')),
}
