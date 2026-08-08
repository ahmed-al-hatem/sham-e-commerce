import 'server-only'

export type AppErrorKind =
  | 'validation'
  | 'unauthenticated'
  | 'forbidden'
  | 'not_found'
  | 'conflict'
  | 'unavailable'
  | 'internal'

export interface AppError {
  kind: AppErrorKind
  code: string
  retryable: boolean
  fieldErrors?: Record<string, string[]>
  correlationId: string
}

export type AppResult<T> =
  | { ok: true; data: T; correlationId: string }
  | { ok: false; error: AppError }

export function createSuccess<T>(data: T, correlationId: string): AppResult<T> {
  return { ok: true, data, correlationId }
}

export function createFailure(
  error: AppError,
): AppResult<never> {
  return { ok: false, error }
}
