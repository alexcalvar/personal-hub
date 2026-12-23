// Copia a mano de los DTO de fintrack. Pendiente: generarlos desde /v3/api-docs.
export type TransactionType = 'INCOME' | 'EXPENSE'

export interface Transaction {
  id: number
  date: string
  /** Siempre positivo; el signo lo da "type" */
  amount: number
  description: string
  category: string | null
  type: TransactionType
  status: 'CONFIRMED' | 'PENDING_REVIEW'
}

export interface TransactionDetail extends Transaction {
  source: 'IMAGE' | 'MANUAL'
  createdAt: string
  image: { id: number; filename: string; aiProvider: string; processedAt: string } | null
}

export interface TransactionPage {
  content: Transaction[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}

export interface TransactionFilters {
  type?: TransactionType
  category?: string
  month?: string
  startDate?: string
  endDate?: string
  page?: number
  size?: number
}

export interface NewTransaction {
  date: string
  amount: number
  description: string
  type: TransactionType
  categoryId: number | null
}

// Summary y Balance son contratos propuestos: los endpoints aún no existen en fintrack
export interface Balance {
  /** Dinero disponible ahora */
  amount: number
}

export interface Summary {
  totalIncome: number
  totalExpense: number
  /** Ingresos menos gastos */
  balance: number
}

export interface DateRange {
  startDate: string
  endDate: string
}

export interface Category {
  id: number
  name: string
  description: string | null
}
