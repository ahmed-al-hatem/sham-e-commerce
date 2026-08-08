import { z } from 'zod'

const SUPABASE_ENV_ERROR_CODE = 'SUPABASE_ENV_INVALID' as const

const supabaseEnvironmentFields = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
] as const

type SupabaseEnvironmentField = (typeof supabaseEnvironmentFields)[number]

export interface SupabasePublicEnvironment {
  supabaseUrl: string
  supabasePublishableKey: string
}

export class SupabaseEnvironmentError extends Error {
  readonly code = SUPABASE_ENV_ERROR_CODE
  readonly fields: SupabaseEnvironmentField[]

  constructor(fields: SupabaseEnvironmentField[]) {
    super('Supabase public environment is invalid.')
    this.name = 'SupabaseEnvironmentError'
    this.fields = fields
  }

  toJSON() {
    return {
      code: this.code,
      fields: this.fields,
    }
  }
}

const supabasePublicEnvironmentSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z
    .string()
    .min(1)
    .refine((value) => {
      try {
        const url = new URL(value)
        return url.protocol === 'https:'
      } catch {
        return false
      }
    }),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z
    .string()
    .regex(/^sb_publishable_.+$/),
})

export function parseSupabasePublicEnvironment(
  input: Record<string, unknown>,
): SupabasePublicEnvironment {
  const result = supabasePublicEnvironmentSchema.safeParse(input)

  if (!result.success) {
    const invalidFields = supabaseEnvironmentFields.filter((field) =>
      result.error.issues.some((issue) => issue.path[0] === field),
    )

    throw new SupabaseEnvironmentError(invalidFields)
  }

  return {
    supabaseUrl: result.data.NEXT_PUBLIC_SUPABASE_URL,
    supabasePublishableKey: result.data.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  }
}

export function getSupabasePublicEnvironment(): SupabasePublicEnvironment {
  return parseSupabasePublicEnvironment({
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  })
}
