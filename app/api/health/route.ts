import {
  createCorrelationId,
} from '@/lib/server/correlation'
import {
  mapHealthError,
} from '@/lib/server/errors'
import {
  logServerEvent,
} from '@/lib/server/logging'
import {
  createSuccess,
} from '@/lib/server/result'
import {
  validateHealthQuery,
} from '@/lib/validators/health'

export async function GET(request: Request): Promise<Response> {
  const correlationId = createCorrelationId()
  const startedAt = Date.now()

  try {
    const query = Object.fromEntries(new URL(request.url).searchParams)
    const validation = validateHealthQuery(query, correlationId)

    if (!validation.ok) {
      logServerEvent({
        event: 'health_request',
        operation: 'GET /api/health',
        status: 400,
        code: validation.error.code,
        durationMs: Date.now() - startedAt,
        correlationId,
      })

      return Response.json(validation, { status: 400 })
    }

    return Response.json(
      createSuccess({ status: 'ok' as const }, correlationId),
      { status: 200 },
    )
  } catch (error) {
    const failure = mapHealthError(error, correlationId)

    logServerEvent({
      event: 'health_request',
      operation: 'GET /api/health',
      status: 500,
      code: failure.ok ? undefined : failure.error.code,
      durationMs: Date.now() - startedAt,
      correlationId,
    })

    return Response.json(failure, { status: 500 })
  }
}
