import type { ApiError } from '../../../shared/api/http'
import { Loading } from '../../../shared/components/Loading'
import styles from './finanzas.module.css'

export function RequestStatus({ loading, error }: { loading: boolean; error?: ApiError }) {
  if (loading) return <Loading />
  if (!error) return null
  return (
    <div role="alert" className={styles.error}>
      <p>{error.message}</p>
      {error.errors.length > 0 && (
        <ul>
          {error.errors.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
