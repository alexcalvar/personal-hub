import type { ApiError } from '../../../shared/api/http'
import type { Category } from '../types'
import { RequestStatus } from './RequestStatus'

interface CategoriesPanelProps {
  categories?: Category[]
  error?: ApiError
  loading: boolean
}

export function CategoriesPanel({ categories, error, loading }: CategoriesPanelProps) {
  return (
    <>
      <RequestStatus loading={loading} error={error} />
      {categories?.length === 0 && <p>Todavía no hay categorías.</p>}
      <ul>
        {categories?.map(({ id, name, description }) => (
          <li key={id}>
            <strong>{name}</strong>
            {description && `: ${description}`}
          </li>
        ))}
      </ul>
    </>
  )
}
