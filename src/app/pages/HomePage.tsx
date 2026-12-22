import { Link } from 'react-router'
import type { HubModule } from '../../shared/modules/HubModule'
import styles from './HomePage.module.css'

interface HomePageProps {
  modules: HubModule[]
}

export function HomePage({ modules }: HomePageProps) {
  return (
    <>
      <h1>Inicio</h1>
      <ul className={styles.grid}>
        {modules.map(({ id, name, description, path, icon: Icon }) => (
          // "key" permite a React identificar cada elemento de una lista
          <li key={id}>
            <Link to={path} className={styles.card}>
              <Icon size={28} aria-hidden="true" />
              <h2>{name}</h2>
              <p>{description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
