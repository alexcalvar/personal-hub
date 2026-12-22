import { Link, Outlet } from 'react-router'
import styles from './Layout.module.css'

export function Layout() {
  return (
    <>
      <header className={styles.header}>
        <Link to="/" className={styles.brand}>
          Personal Hub
        </Link>
      </header>
      <main className={styles.content}>
        {/* Outlet: hueco donde el router pinta la página activa */}
        <Outlet />
      </main>
    </>
  )
}
