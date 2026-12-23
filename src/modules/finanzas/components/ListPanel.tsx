import { useState, type FormEvent } from 'react'
import { getTransactions } from '../api'
import { useRequest } from '../hooks/useRequest'
import type { Category, TransactionFilters, TransactionPage, TransactionType } from '../types'
import styles from './finanzas.module.css'
import { formatAmount, TYPE_LABELS } from './format'
import { Pager } from './Pager'
import { RequestStatus } from './RequestStatus'

export function ListPanel({ categories }: { categories: Category[] }) {
  // Componente "controlado": React guarda el valor de cada campo en el estado
  const [filters, setFilters] = useState<TransactionFilters>({ size: 20 })
  // Filtros de la última búsqueda, para paginar sin mezclar cambios sin enviar
  const [searched, setSearched] = useState<TransactionFilters>({})
  const { data, error, loading, run } = useRequest<TransactionPage>()

  const set = (changes: TransactionFilters) => setFilters({ ...filters, ...changes })

  function search(next: TransactionFilters) {
    setSearched(next)
    void run(() => getTransactions(next))
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    search({ ...filters, page: 0 })
  }

  // El backend no admite "month" junto con un rango de fechas
  const hasRange = Boolean(filters.startDate || filters.endDate)

  return (
    <>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label>
          Tipo
          <select
            value={filters.type ?? ''}
            onChange={(e) => set({ type: (e.target.value || undefined) as TransactionType })}
          >
            <option value="">Todos</option>
            <option value="INCOME">{TYPE_LABELS.INCOME}</option>
            <option value="EXPENSE">{TYPE_LABELS.EXPENSE}</option>
          </select>
        </label>
        <label>
          Categoría
          <select
            value={filters.category ?? ''}
            onChange={(e) => set({ category: e.target.value })}
          >
            <option value="">Todas</option>
            {categories.map(({ id, name }) => (
              <option key={id} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Mes
          <input
            type="month"
            placeholder="aaaa-mm"
            pattern="\d{4}-\d{2}"
            disabled={hasRange}
            value={filters.month ?? ''}
            onChange={(e) => set({ month: e.target.value })}
          />
        </label>
        <label>
          Desde
          <input
            type="date"
            disabled={Boolean(filters.month)}
            max={filters.endDate}
            value={filters.startDate ?? ''}
            onChange={(e) => set({ startDate: e.target.value })}
          />
        </label>
        <label>
          Hasta
          <input
            type="date"
            disabled={Boolean(filters.month)}
            min={filters.startDate}
            value={filters.endDate ?? ''}
            onChange={(e) => set({ endDate: e.target.value })}
          />
        </label>
        <label>
          Por página
          <input
            type="number"
            min={1}
            max={100}
            required
            value={filters.size ?? ''}
            onChange={(e) => set({ size: e.target.value ? Number(e.target.value) : undefined })}
          />
        </label>
        <button type="submit">Buscar</button>
      </form>

      <RequestStatus loading={loading} error={error} />

      {data && data.content.length === 0 && <p>No hay transacciones con esos filtros.</p>}
      {data && data.content.length > 0 && (
        <>
          <div className={styles.scroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Fecha</th>
                  <th>Descripción</th>
                  <th>Categoría</th>
                  <th>Importe</th>
                </tr>
              </thead>
              <tbody>
                {data.content.map((t) => (
                  <tr key={t.id}>
                    <td>{t.id}</td>
                    <td>{t.date}</td>
                    <td>{t.description}</td>
                    <td>{t.category ?? '—'}</td>
                    <td>{formatAmount(t.amount, t.type)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pager page={data} onChange={(page) => search({ ...searched, page })} />
        </>
      )}
    </>
  )
}
