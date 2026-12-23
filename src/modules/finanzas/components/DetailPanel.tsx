import { useCallback, useEffect, useState } from 'react'
import { getTransaction, getTransactions } from '../api'
import { useRequest } from '../hooks/useRequest'
import type { Category, TransactionDetail, TransactionPage } from '../types'
import styles from './finanzas.module.css'
import { formatAmount } from './format'
import { Pager } from './Pager'
import { RequestStatus } from './RequestStatus'
import { TransactionSummary } from './TransactionSummary'

export function DetailPanel({ categories }: { categories: Category[] }) {
  const [category, setCategory] = useState('')
  const [selectedId, setSelectedId] = useState<number>()
  const list = useRequest<TransactionPage>()
  const detail = useRequest<TransactionDetail>()
  const runList = list.run

  const load = useCallback(
    (nextCategory: string, page: number) => {
      // Al cambiar de filtro o de página, el detalle anterior deja de mostrarse
      setSelectedId(undefined)
      void runList(() => getTransactions({ category: nextCategory, page, size: 10 }))
    },
    [runList],
  )

  // Primera carga: todas las categorías, primera página
  useEffect(() => {
    void runList(() => getTransactions({ page: 0, size: 10 }))
  }, [runList])

  function select(id: number) {
    setSelectedId(id)
    void detail.run(() => getTransaction(id))
  }

  return (
    <>
      <div className={styles.form}>
        <label>
          Categoría
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value)
              load(e.target.value, 0)
            }}
          >
            <option value="">Todas</option>
            {categories.map(({ id, name }) => (
              <option key={id} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <RequestStatus loading={list.loading} error={list.error} />

      {list.data && list.data.content.length === 0 && <p>No hay transacciones.</p>}
      {list.data && list.data.content.length > 0 && (
        <>
          <ul className={styles.choices} aria-label="Transacciones">
            {list.data.content.map((t) => (
              <li key={t.id}>
                <button type="button" aria-pressed={selectedId === t.id} onClick={() => select(t.id)}>
                  <span>{t.date}</span>
                  <span>
                    {t.description}
                    <small>{t.category ?? 'Sin categoría'}</small>
                  </span>
                  <span>{formatAmount(t.amount, t.type)}</span>
                </button>
              </li>
            ))}
          </ul>
          <Pager page={list.data} onChange={(page) => load(category, page)} />
        </>
      )}

      {selectedId !== undefined && (
        <>
          <RequestStatus loading={detail.loading} error={detail.error} />
          {detail.data && <TransactionSummary transaction={detail.data} />}
        </>
      )}
    </>
  )
}
