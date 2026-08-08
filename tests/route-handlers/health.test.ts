import { describe, expect, it } from 'vitest'

import { GET } from '@/app/api/health/route'

describe('GET /api/health', () => {
  it('returns the minimum safe success result without query parameters', async () => {
    const response = await GET(new Request('http://localhost/api/health'))

    expect(response.status).toBe(200)
    expect(await response.json()).toMatchObject({
      ok: true,
      data: { status: 'ok' },
      correlationId: expect.any(String),
    })
  })

  it('rejects unknown query parameters', async () => {
    const response = await GET(
      new Request('http://localhost/api/health?anything=value'),
    )

    expect(response.status).toBe(400)
    expect(await response.json()).toMatchObject({
      ok: false,
      error: {
        kind: 'validation',
        code: 'health.invalid_query',
        retryable: false,
        correlationId: expect.any(String),
      },
    })
  })
})
