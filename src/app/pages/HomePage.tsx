import { ArrowRight } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import type { HubModule } from '../../shared/modules/HubModule'
import { comingSoon } from '../comingSoon'
import { formatToday, getGreeting } from './greeting'
import styles from './HomePage.module.css'

interface HomePageProps {
  modules: HubModule[]
}

export function HomePage({ modules }: HomePageProps) {
  const now = new Date()

  return (
    <>
      <h1 className={styles.greeting}>{getGreeting(now)} 👋</h1>
      <p className={styles.date}>{formatToday(now)}</p>

      <ul className={styles.grid} aria-label="Módulos">
        {modules.map(({ id, name, description, path, icon: Icon, color }) => (
          // "key" permite a React identificar cada elemento de una lista
          <li key={id}>
            <Link
              to={path}
              className={styles.card}
              // Variable CSS: cada tarjeta recibe su color y la hoja de estilos lo usa
              style={{ '--module-color': color } as CSSProperties}
            >
              <span className={styles.icon}>
                <Icon size={24} aria-hidden="true" />
              </span>
              <h2>{name}</h2>
              <p>{description}</p>
              <span className={styles.open}>
                Abrir <ArrowRight size={16} aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <ul className={styles.grid} aria-label="Próximamente">
        {comingSoon.map(({ name, description, icon: Icon }) => (
          <li key={name} className={`${styles.card} ${styles.upcoming}`}>
            <span className={styles.icon}>
              <Icon size={24} aria-hidden="true" />
            </span>
            <h2>{name}</h2>
            <p>{description}</p>
            <span className={styles.badge}>Próximamente</span>
          </li>
        ))}
      </ul>
    </>
  )
}
