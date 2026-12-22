import { House } from 'lucide-react'
import { NavLink, Outlet } from 'react-router'
import type { HubModule } from '../../shared/modules/HubModule'
import styles from './Layout.module.css'

interface LayoutProps {
  modules: HubModule[]
}

export function Layout({ modules }: LayoutProps) {
  return (
    <div className={styles.shell}>
      <header className={styles.sidebar}>
        <p className={styles.brand}>Personal Hub</p>
        <nav aria-label="Principal" className={styles.nav}>
          {/* NavLink marca como activo el enlace de la ruta actual */}
          <NavLink to="/" end className={styles.link}>
            <House size={18} aria-hidden="true" />
            Inicio
          </NavLink>
          {modules.map(({ id, name, path, icon: Icon }) => (
            <NavLink key={id} to={path} className={styles.link}>
              <Icon size={18} aria-hidden="true" />
              {name}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className={styles.content}>
        {/* Outlet: hueco donde el router pinta la página activa */}
        <Outlet />
      </main>
    </div>
  )
}
