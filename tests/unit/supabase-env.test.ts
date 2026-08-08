import { describe, expect, it, vi } from 'vitest'

import {
  SupabaseEnvironmentError,
  parseSupabasePublicEnvironment,
} from '@/lib/env/supabase'

const validEnvironment = {
  NEXT_PUBLIC_SUPABASE_URL: 'https://iphbnzljtyefficqyajq.supabase.co',
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_fakeDevelopmentKey',
}

function expectEnvironmentError(error: unknown, fields: string[]) {
  expect(error).toBeInstanceOf(SupabaseEnvironmentError)
  expect(error).toMatchObject({
    code: 'SUPABASE_ENV_INVALID',
    fields,
  })
}

describe('parseSupabasePublicEnvironment', () => {
  it('accepts a valid HTTPS URL and modern sb_publishable_ key', () => {
    expect(parseSupabasePublicEnvironment(validEnvironment)).toEqual({
      supabaseUrl: validEnvironment.NEXT_PUBLIC_SUPABASE_URL,
      supabasePublishableKey:
        validEnvironment.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    })
  })

  it('rejects a missing URL', () => {
    expect(() =>
      parseSupabasePublicEnvironment({
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
          validEnvironment.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
      }),
    ).toThrowError(SupabaseEnvironmentError)
  })

  it('rejects a malformed URL', () => {
    expect(() =>
      parseSupabasePublicEnvironment({
        ...validEnvironment,
        NEXT_PUBLIC_SUPABASE_URL: 'not-a-url',
      }),
    ).toThrowError(SupabaseEnvironmentError)
  })

  it('rejects a non-HTTPS URL', () => {
    expect(() =>
      parseSupabasePublicEnvironment({
        ...validEnvironment,
        NEXT_PUBLIC_SUPABASE_URL: 'http://iphbnzljtyefficqyajq.supabase.co',
      }),
    ).toThrowError(SupabaseEnvironmentError)
  })

  it('rejects a missing publishable key', () => {
    expect(() =>
      parseSupabasePublicEnvironment({
        NEXT_PUBLIC_SUPABASE_URL: validEnvironment.NEXT_PUBLIC_SUPABASE_URL,
      }),
    ).toThrowError(SupabaseEnvironmentError)
  })

  it('rejects sb_secret_ values', () => {
    expect(() =>
      parseSupabasePublicEnvironment({
        ...validEnvironment,
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_secret_fakeSecretValue',
      }),
    ).toThrowError(SupabaseEnvironmentError)
  })

  it('rejects legacy JWT-like keys', () => {
    expect(() =>
      parseSupabasePublicEnvironment({
        ...validEnvironment,
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.fake.fake',
      }),
    ).toThrowError(SupabaseEnvironmentError)
  })

  it('rejects an empty value after the sb_publishable_ prefix', () => {
    expect(() =>
      parseSupabasePublicEnvironment({
        ...validEnvironment,
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_',
      }),
    ).toThrowError(SupabaseEnvironmentError)
  })

  it('returns stable invalid field names only', () => {
    try {
      parseSupabasePublicEnvironment({
        NEXT_PUBLIC_SUPABASE_URL: 'http://example.test',
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_secret_fakeSecretValue',
      })
    } catch (error) {
      expectEnvironmentError(error, [
        'NEXT_PUBLIC_SUPABASE_URL',
        'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
      ])
      return
    }

    throw new Error('Expected Supabase environment validation to fail')
  })

  it('never includes supplied URL or key sentinel values in thrown errors', () => {
    const sentinelUrl = 'http://sentinel-url.example.test'
    const sentinelKey = 'sb_secret_sentinelKeyValue'

    try {
      parseSupabasePublicEnvironment({
        NEXT_PUBLIC_SUPABASE_URL: sentinelUrl,
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: sentinelKey,
      })
    } catch (error) {
      expect(error).toBeInstanceOf(SupabaseEnvironmentError)

      const safeError = error as SupabaseEnvironmentError
      const serialized = JSON.stringify(safeError)

      expect(safeError.message).not.toContain(sentinelUrl)
      expect(safeError.message).not.toContain(sentinelKey)
      expect(safeError.stack).not.toContain(sentinelUrl)
      expect(safeError.stack).not.toContain(sentinelKey)
      expect(serialized).not.toContain(sentinelUrl)
      expect(serialized).not.toContain(sentinelKey)
      return
    }

    throw new Error('Expected Supabase environment validation to fail')
  })

  it('never calls fetch', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch')

    parseSupabasePublicEnvironment(validEnvironment)

    expect(fetchSpy).not.toHaveBeenCalled()
  })
})
