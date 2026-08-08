import { describe, expect, it } from 'vitest'

import {
  createFailure,
  createSuccess,
  type AppErrorKind,
} from '@/lib/server/result'
import { createCorrelationId } from '@/lib/server/correlation'

describe('AppResult', () => {
  it('creates a typed success result with a correlation ID', () => {
    expect(createSuccess({ status: 'ok' }, 'corr-success')).toEqual({
      ok: true,
      data: { status: 'ok' },
      correlationId: 'corr-success',
    })
  })

  it('creates a typed failure result without raw failure details', () => {
    const kinds: AppErrorKind[] = [
      'validation',
      'unauthenticated',
      'forbidden',
      'not_found',
      'conflict',
      'unavailable',
      'internal',
    ]

    expect(
      createFailure({
        kind: kinds[0],
        code: 'health.invalid_query',
        retryable: false,
        correlationId: 'corr-failure',
      }),
    ).toEqual({
      ok: false,
      error: {
        kind: 'validation',
        code: 'health.invalid_query',
        retryable: false,
        correlationId: 'corr-failure',
      },
    })
  })

  it('generates an opaque correlation ID', () => {
    const correlationId = createCorrelationId()

    expect(correlationId).toMatch(/^corr_[0-9a-f-]{36}$/)
    expect(correlationId).not.toContain('http')
  })
})
