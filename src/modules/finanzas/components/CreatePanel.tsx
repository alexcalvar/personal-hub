import { useState, type FormEvent } from 'react'
import { createTransaction } from '../api'
import { useRequest } from '../hooks/useRequest'
import type { Category, TransactionDetail, TransactionType } from '../types'
import styles from './finanzas.module.css'
import { TYPE_LABELS } from './format'
import { RequestStatus } from './RequestStatus'
import { TransactionSummary } from './TransactionSummary'

/** Fecha local en formato aaaa-mm-dd (toISOString daría la fecha en UTC). */
const today = () => new Date().toLocaleDateString('sv-SE')

const emptyForm = () => ({
  date: today(),
  amount: '',
  description: '',
  type: 'EXPENSE' as TransactionType,
  categoryId: '',
})

export function CreatePanel({ categories }: { categories: Category[] }) {
  const [form, setForm] = useState(emptyForm)
  const { data, error, loading, run } = useRequest<TransactionDetail>()

  const set = (changes: Partial<typeof form>) => setForm((current) => ({ ...current, ...changes }))

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    void run(async () => {
      const created = await createTransaction({
        ...form,
        amount: Number(form.amount),
        categoryId: form.categoryId ? Number(form.categoryId) : null,
      })
      // Solo se vacía si se ha guardado; con un error no se pierde lo escrito
      setForm(emptyForm())
      return created
    })
  }

  return (
    <>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label>
          Tipo
          <select value={form.type} onChange={(e) => set({ type: e.target.value as TransactionType })}>
            <option value="EXPENSE">{TYPE_LABELS.EXPENSE}</option>
            <option value="INCOME">{TYPE_LABELS.INCOME}</option>
          </select>
        </label>
        <label>
          Fecha
          <input type="date" required value={form.date} onChange={(e) => set({ date: e.target.value })} />
        </label>
        <label>
          Importe (€)
          <input
            type="number"
            min={0.01}
            max={99999999.99}
            step={0.01}
            required
            value={form.amount}
            onChange={(e) => set({ amount: e.target.value })}
          />
        </label>
        <label>
          Descripción
          <input
            type="text"
            maxLength={255}
            required
            value={form.description}
            onChange={(e) => set({ description: e.target.value })}
          />
        </label>
        <label>
          Categoría
          <select value={form.categoryId} onChange={(e) => set({ categoryId: e.target.value })}>
            <option value="">Sin categoría</option>
            {categories.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" disabled={loading}>
          Guardar
        </button>
      </form>
      <RequestStatus loading={loading} error={error} />
      {data && (
        <>
          <p role="status">Transacción guardada.</p>
          <TransactionSummary transaction={data} />
        </>
      )}
    </>
  )
}
