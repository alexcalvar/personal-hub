import type { Transaction, TransactionType } from '../types'

export const TYPE_LABELS: Record<TransactionType, string> = {
  INCOME: 'Ingreso',
  EXPENSE: 'Gasto',
}

export const STATUS_LABELS: Record<Transaction['status'], string> = {
  CONFIRMED: 'Confirmada',
  PENDING_REVIEW: 'Pendiente de revisar',
}

const euros = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })

export function formatEuros(amount: number): string {
  return euros.format(amount)
}

export function formatAmount(amount: number, type: TransactionType): string {
  return euros.format(type === 'EXPENSE' ? -amount : amount)
}
