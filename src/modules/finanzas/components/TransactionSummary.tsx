import type { TransactionDetail } from '../types'
import styles from './finanzas.module.css'
import { formatAmount, STATUS_LABELS, TYPE_LABELS } from './format'

export function TransactionSummary({ transaction: t }: { transaction: TransactionDetail }) {
  return (
    <dl className={styles.detail}>
      <dt>ID</dt>
      <dd>{t.id}</dd>
      <dt>Fecha</dt>
      <dd>{t.date}</dd>
      <dt>Descripción</dt>
      <dd>{t.description}</dd>
      <dt>Importe</dt>
      <dd>
        {formatAmount(t.amount, t.type)} ({TYPE_LABELS[t.type]})
      </dd>
      <dt>Categoría</dt>
      <dd>{t.category ?? '—'}</dd>
      <dt>Estado</dt>
      <dd>{STATUS_LABELS[t.status]}</dd>
      <dt>Origen</dt>
      <dd>{t.source === 'MANUAL' ? 'Manual' : `Imagen: ${t.image?.filename ?? '—'}`}</dd>
      <dt>Creada</dt>
      <dd>{new Date(t.createdAt).toLocaleString('es-ES')}</dd>
    </dl>
  )
}
