import type { CSSProperties, ReactNode } from 'react'
import styles from './Orbit.module.css'

export interface OrbitItem {
  key: string
  color?: string
  content: ReactNode
}

interface OrbitProps {
  /** Lo que ocupa el centro del círculo */
  center: ReactNode
  items: OrbitItem[]
  /** Nombre de la lista para lectores de pantalla */
  label: string
}

/** Huecos del panal (grados; -90 es arriba), en el orden en que se ocupan. */
const SLOTS = [-150, -30, 150, 30, -90, 90]

/** Con más elementos que huecos, se reparten por igual alrededor del centro. */
function orbitStyle(index: number, total: number, color?: string): CSSProperties {
  const angle = total <= SLOTS.length ? SLOTS[index] : (360 / total) * index - 90
  return { '--angle': `${angle}deg`, '--module-color': color } as CSSProperties
}

export function Orbit({ center, items, label }: OrbitProps) {
  const emptySlots = SLOTS.map((_, index) => index).slice(items.length)

  return (
    <div className={styles.orbit}>
      <div className={styles.center}>{center}</div>

      <ul className={styles.list} aria-label={label}>
        {items.map(({ key, color, content }, index) => (
          <li key={key} className={styles.item} style={orbitStyle(index, items.length, color)}>
            {content}
          </li>
        ))}
      </ul>

      {/* Burbujas vacías: solo decoran y completan el panal */}
      {emptySlots.map((index) => (
        <span
          key={index}
          aria-hidden="true"
          className={`${styles.item} ${styles.empty}`}
          style={orbitStyle(index, SLOTS.length)}
        />
      ))}
    </div>
  )
}
