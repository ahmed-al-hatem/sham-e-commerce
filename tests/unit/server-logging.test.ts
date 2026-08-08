import { describe, expect, it, vi } from 'vitest'

import { logServerEvent } from '@/lib/server/logging'

describe('server logging', () => {
  it('logs only the typed allowlist', () => {
    const info = vi.spyOn(console, 'info').mockImplementation(() => {})

    logServerEvent({
      event: 'health_request',
      operation: 'GET /api/health',
      status: 400,
      code: 'health.invalid_query',
      durationMs: 2,
      correlationId: 'corr-log',
    })

    expect(info).toHaveBeenCalledWith('server_event', {
      event: 'health_request',
      operation: 'GET /api/health',
      status: 400,
      code: 'health.invalid_query',
      durationMs: 2,
      correlationId: 'corr-log',
    })
  })
})
