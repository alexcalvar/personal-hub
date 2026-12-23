import { request } from '../../shared/api/http'
import type {
  Balance,
  Category,
  DateRange,
  NewTransaction,
  Summary,
  TransactionDetail,
  TransactionFilters,
  TransactionPage,
} from './types'

const BASE_URL = import.meta.env.VITE_FINANZAS_API_URL ?? 'http://localhost:8080/fintrack/api/v1'

/** Monta la query string; los filtros vacíos no se envían. */
function query(filters: object): string {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(filters)) {
    if (value !== undefined && value !== '') params.set(key, String(value))
  }
  return params.size > 0 ? `?${params}` : ''
}

export function getTransactions(filters: TransactionFilters): Promise<TransactionPage> {
  return request(`${BASE_URL}/transactions${query(filters)}`)
}

export function getSummary(range: DateRange): Promise<Summary> {
  return request(`${BASE_URL}/transactions/summary${query(range)}`)
}

export function getTransaction(id: number): Promise<TransactionDetail> {
  return request(`${BASE_URL}/transactions/${id}`)
}

export function createTransaction(transaction: NewTransaction): Promise<TransactionDetail> {
  return request(`${BASE_URL}/transactions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(transaction),
  })
}

export function getCategories(): Promise<Category[]> {
  return request(`${BASE_URL}/categories`)
}

export function getBalance(): Promise<Balance> {
  return request(`${BASE_URL}/balance`)
}
