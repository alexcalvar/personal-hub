/** Error de una llamada a la API. Los campos salen de ProblemDetail (RFC 7807). */
export interface ApiError extends Error {
  status?: number
  errors: string[]
}

interface ProblemDetail {
  detail?: string
  title?: string
  errors?: string[]
}

function apiError(message: string, status?: number, errors: string[] = []): ApiError {
  return Object.assign(new Error(message), { status, errors })
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof Error && 'errors' in error) return error as ApiError
  return apiError(error instanceof Error ? error.message : 'Error desconocido')
}

export async function request<T>(url: string, init?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(url, init)
  } catch {
    // fetch solo falla así si no hay conexión o el navegador bloquea por CORS
    throw apiError(`No se ha podido conectar con el servidor (${url}).`)
  }

  // fetch no lanza error con un 4xx o 5xx: hay que mirar "ok"
  if (!response.ok) {
    const problem = (await response.json().catch(() => ({}))) as ProblemDetail
    throw apiError(
      problem.detail ?? problem.title ?? `Error ${response.status}`,
      response.status,
      problem.errors,
    )
  }

  return (await response.json()) as T
}
