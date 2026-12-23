import type { TransactionPage } from '../types'
import styles from './finanzas.module.css'

interface PagerProps {
  page: TransactionPage
  onChange: (page: number) => void
}

export function Pager({ page: { page, totalPages, totalElements }, onChange }: PagerProps) {
  return (
    <div className={styles.pager}>
      <button type="button" disabled={page === 0} onClick={() => onChange(page - 1)}>
        Anterior
      </button>
      <span>
        Página {page + 1} de {totalPages} ({totalElements} en total)
      </span>
      <button type="button" disabled={page + 1 >= totalPages} onClick={() => onChange(page + 1)}>
        Siguiente
      </button>
    </div>
  )
}
