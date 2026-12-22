import { Dumbbell, Utensils, type LucideIcon } from 'lucide-react'

interface UpcomingModule {
  name: string
  description: string
  icon: LucideIcon
}

/** Anuncios sin pantalla ni ruta. Al crear el módulo real, se borra de aquí. */
export const comingSoon: UpcomingModule[] = [
  { name: 'Alimentación', description: 'Comidas y menús.', icon: Utensils },
  { name: 'Deporte', description: 'Entrenamientos y progreso.', icon: Dumbbell },
]
