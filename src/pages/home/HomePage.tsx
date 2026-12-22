import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import type { HubModule } from '../../shared/types/HubModule'
import { comingSoon } from './comingSoon'
import styles from './HomePage.module.css'

interface HomePageProps {
  modules: HubModule[]
}

/** Huecos del panal (grados; -90 es arriba), en el orden en que se ocupan. */
const SLOTS = [-150, -30, 150, 30, -90, 90]

/** Con más elementos que huecos, se reparten por igual alrededor del logo. */
function orbitStyle(index: number, total: number, color?: string): CSSProperties {
  const angle = total <= SLOTS.length ? SLOTS[index] : (360 / total) * index - 90
  return { '--angle': `${angle}deg`, '--module-color': color } as CSSProperties
}

export function HomePage({ modules }: HomePageProps) {
  const total = modules.length + comingSoon.length
  const emptySlots = SLOTS.map((_, index) => index).slice(total)

  return (
    <>
      {/* Título oculto a la vista, pero disponible para lectores de pantalla */}
      <h1 className={styles.srOnly}>Inicio</h1>

      <div className={styles.orbit}>
        <div className={styles.logo}>
          {/* Los ficheros de public/ se sirven desde la raíz de la web */}
          <img src="/LogoEntrada.png" alt="Alex Calvar" />
        </div>

        <ul className={styles.list} aria-label="Módulos">
          {modules.map(({ id, name, description, path, icon: Icon, color }, index) => (
            <li key={id} className={styles.item} style={orbitStyle(index, total, color)}>
              <Link to={path} className={styles.node}>
                <Icon size={32} aria-hidden="true" />
                <span className={styles.name}>{name}</span>
                <span className={styles.description}>{description}</span>
              </Link>
            </li>
          ))}
          {comingSoon.map(({ name, description, icon: Icon }, index) => (
            <li
              key={name}
              className={styles.item}
              style={orbitStyle(modules.length + index, total)}
            >
              {/* tabIndex permite ver la descripción también con el teclado */}
              <div className={`${styles.node} ${styles.upcoming}`} tabIndex={0}>
                <Icon size={32} aria-hidden="true" />
                <span className={styles.name}>{name}</span>
                <span className={styles.badge}>Próximamente</span>
                <span className={styles.description}>{description}</span>
              </div>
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
    </>
  )
}
