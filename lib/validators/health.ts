import { z } from 'zod'

import {
  createHealthValidationFailure,
} from '@/lib/server/errors'
import {
  createSuccess,
  type AppResult,
} from '@/lib/server/result'

const healthQuerySchema = z.object({}).strict()

export type HealthQuery = z.infer<typeof healthQuerySchema>

export function validateHealthQuery(
  input: unknown,
  correlationId: string,
): AppResult<HealthQuery> {
  const result = healthQuerySchema.safeParse(input)

  if (!result.success) {
    return createHealthValidationFailure(correlationId)
  }

  return createSuccess(result.data, correlationId)
}
