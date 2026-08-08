import 'server-only'

import { createFailure, type AppResult } from '@/lib/server/result'

export function createHealthValidationFailure(
  correlationId: string,
): AppResult<never> {
  return createFailure({
    kind: 'validation',
    code: 'health.invalid_query',
    retryable: false,
    correlationId,
  })
}

export function createHealthInternalFailure(
  correlationId: string,
): AppResult<never> {
  return createFailure({
    kind: 'internal',
    code: 'health.internal',
    retryable: true,
    correlationId,
  })
}

export function mapHealthError(
  _error: unknown,
  correlationId: string,
): AppResult<never> {
  return createHealthInternalFailure(correlationId)
}
