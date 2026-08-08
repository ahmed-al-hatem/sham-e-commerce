import { describe, expect, it } from 'vitest'

import { validateHealthQuery } from '@/lib/validators/health'

describe('validateHealthQuery', () => {
  it('accepts an empty strict query object', () => {
    expect(validateHealthQuery({}, 'corr-empty')).toEqual({
      ok: true,
      data: {},
      correlationId: 'corr-empty',
    })
  })

  it('rejects every query parameter with the approved validation code', () => {
    expect(validateHealthQuery({ anything: 'value' }, 'corr-query')).toEqual({
      ok: false,
      error: {
        kind: 'validation',
        code: 'health.invalid_query',
        retryable: false,
        correlationId: 'corr-query',
      },
    })
  })
})
