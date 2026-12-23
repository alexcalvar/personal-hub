import { useCallback, useRef, useState } from 'react'
import { toApiError, type ApiError } from '../../../shared/api/http'

/** Estado de una llamada: datos, error y si está en curso. */
export function useRequest<T>() {
  const [data, setData] = useState<T>()
  const [error, setError] = useState<ApiError>()
  const [loading, setLoading] = useState(false)
  const latest = useRef(0)

  const run = useCallback(async (call: () => Promise<T>) => {
    const current = ++latest.current
    setLoading(true)
    setError(undefined)
    setData(undefined)
    try {
      const result = await call()
      // Si mientras tanto se lanzó otra llamada, esta respuesta ya no vale
      if (current === latest.current) setData(result)
    } catch (cause) {
      if (current === latest.current) setError(toApiError(cause))
    } finally {
      if (current === latest.current) setLoading(false)
    }
  }, [])

  return { data, error, loading, run }
}
