import { useEffect } from 'react'
import { getBalance } from '../api'
import { useRequest } from '../hooks/useRequest'
import type { Balance } from '../types'
import styles from './finanzas.module.css'
import { formatEuros } from './format'
import { RequestStatus } from './RequestStatus'

export function BalancePanel() {
  const { data, error, loading, run } = useRequest<Balance>()

  // Se pide cada vez que se abre, así refleja las últimas transacciones
  useEffect(() => {
    void run(getBalance)
  }, [run])

  return (
    <>
      <RequestStatus loading={loading} error={error} />
      {data && (
        <p className={`${styles.amount} ${data.amount < 0 ? styles.negative : styles.positive}`}>
          {formatEuros(data.amount)}
        </p>
      )}
    </>
  )
}
