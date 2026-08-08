import { describe, expect, it } from 'vitest'

import {
  createHealthInternalFailure,
  createHealthValidationFailure,
  mapHealthError,
} from '@/lib/server/errors'

describe('health server errors', () => {
  it('creates the approved validation failure', () => {
    expect(createHealthValidationFailure('corr-validation')).toEqual({
      ok: false,
      error: {
        kind: 'validation',
        code: 'health.invalid_query',
        retryable: false,
        correlationId: 'corr-validation',
      },
    })
  })

  it('maps unknown exceptions to a safe internal failure', () => {
    const error = new Error('secret internal detail')
    const result = mapHealthError(error, 'corr-internal')

    expect(result).toEqual(createHealthInternalFailure('corr-internal'))
    expect(JSON.stringify(result)).not.toContain('secret internal detail')
  })
})
