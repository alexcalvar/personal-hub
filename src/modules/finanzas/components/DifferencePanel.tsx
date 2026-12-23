import { useState, type FormEvent } from 'react'
import { getSummary } from '../api'
import { useRequest } from '../hooks/useRequest'
import type { Summary } from '../types'
import styles from './finanzas.module.css'
import { formatEuros } from './format'
import { RequestStatus } from './RequestStatus'

export function DifferencePanel() {
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const { data, error, loading, run } = useRequest<Summary>()

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    void run(() => getSummary({ startDate, endDate }))
  }

  return (
    <>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label>
          Desde
          <input type="date" required max={endDate} value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        </label>
        <label>
          Hasta
          <input type="date" required min={startDate} value={endDate} onChange={(e) => setEndDate(e.target.value)} />
        </label>
        <button type="submit">Calcular</button>
      </form>

      <RequestStatus loading={loading} error={error} />

      {data && (
        <dl className={styles.totals}>
          <div>
            <dt>Ingresos</dt>
            <dd className={styles.positive}>{formatEuros(data.totalIncome)}</dd>
          </div>
          <div>
            <dt>Gastos</dt>
            <dd className={styles.negative}>{formatEuros(data.totalExpense)}</dd>
          </div>
          <div>
            <dt>Diferencia</dt>
            <dd className={data.balance < 0 ? styles.negative : styles.positive}>
              {formatEuros(data.balance)}
            </dd>
          </div>
        </dl>
      )}
    </>
  )
}
