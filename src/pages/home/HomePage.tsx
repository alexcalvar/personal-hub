import { Link } from 'react-router'
import { Orbit, type OrbitItem } from '../../shared/components/Orbit'
import orbit from '../../shared/components/Orbit.module.css'
import type { HubModule } from '../../shared/types/HubModule'
import { comingSoon } from './comingSoon'
import styles from './HomePage.module.css'

interface HomePageProps {
  modules: HubModule[]
}

export function HomePage({ modules }: HomePageProps) {
  const items: OrbitItem[] = [
    ...modules.map(({ id, name, description, path, icon: Icon, color }) => ({
      key: id,
      color,
      content: (
        <Link to={path} className={orbit.node}>
          <Icon size={32} aria-hidden="true" />
          <span className={orbit.name}>{name}</span>
          <span className={orbit.description}>{description}</span>
        </Link>
      ),
    })),
    ...comingSoon.map(({ name, description, icon: Icon }) => ({
      key: name,
      content: (
        // tabIndex permite ver la descripción también con el teclado
        <div className={`${orbit.node} ${orbit.upcoming}`} tabIndex={0}>
          <Icon size={32} aria-hidden="true" />
          <span className={orbit.name}>{name}</span>
          <span className={orbit.badge}>Próximamente</span>
          <span className={orbit.description}>{description}</span>
        </div>
      ),
    })),
  ]

  return (
    <>
      {/* Título oculto a la vista, pero disponible para lectores de pantalla */}
      <h1 className={styles.srOnly}>Inicio</h1>
      <Orbit
        label="Módulos"
        items={items}
        center={
          <div className={styles.logo}>
            {/* Los ficheros de public/ se sirven desde la raíz de la web */}
            <img src="/LogoEntrada.png" alt="Alex Calvar" />
          </div>
        }
      />
    </>
  )
}
