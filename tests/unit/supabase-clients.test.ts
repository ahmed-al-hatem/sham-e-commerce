import { beforeEach, describe, expect, it, vi } from 'vitest'

type ServerClientOptions = {
  cookies: {
    getAll: () => unknown
    setAll: (...args: unknown[]) => unknown
  }
}

const createBrowserClient = vi.fn(
  (...args: [string, string, unknown?]) => {
    void args
    return { kind: 'browser-client' }
  },
)
const createServerClient = vi.fn(
  (...args: [string, string, ServerClientOptions]) => {
    void args
    return { kind: 'server-client' }
  },
)
const cookies = vi.fn()

vi.mock('@supabase/ssr', () => ({
  createBrowserClient,
  createServerClient,
}))

vi.mock('next/headers', () => ({ cookies }))

const environment = {
  url: 'https://example.supabase.co',
  publishableKey: 'sb_publishable_fakeTestKey',
}

beforeEach(() => {
  vi.clearAllMocks()
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', environment.url)
  vi.stubEnv(
    'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
    environment.publishableKey,
  )
})

describe('createBrowserSupabaseClient', () => {
  it('passes only the validated public URL and publishable key', async () => {
    const { createBrowserSupabaseClient } = await import(
      '@/lib/supabase/client'
    )

    createBrowserSupabaseClient()

    expect(createBrowserClient).toHaveBeenCalledWith(
      environment.url,
      environment.publishableKey,
    )
  })

  it('does not pass a secret or privileged option', async () => {
    const { createBrowserSupabaseClient } = await import(
      '@/lib/supabase/client'
    )

    createBrowserSupabaseClient()

    expect(createBrowserClient.mock.calls[0]).toHaveLength(2)
    expect(createBrowserClient.mock.calls[0]?.[2]).toBeUndefined()
  })

  it('does not fetch during construction', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
    const { createBrowserSupabaseClient } = await import(
      '@/lib/supabase/client'
    )

    createBrowserSupabaseClient()

    expect(fetchSpy).not.toHaveBeenCalled()
  })
})

describe('createServerSupabaseClient', () => {
  const cookieStore = {
    getAll: vi.fn(() => [{ name: 'session', value: 'fake-cookie' }]),
    set: vi.fn(),
  }

  beforeEach(() => {
    cookies.mockResolvedValue(cookieStore)
  })

  it('awaits cookies and passes the public values with a cookies adapter', async () => {
    const { createServerSupabaseClient } = await import(
      '@/lib/supabase/server'
    )

    await createServerSupabaseClient()

    expect(cookies).toHaveBeenCalledTimes(1)
    expect(createServerClient).toHaveBeenCalledWith(
      environment.url,
      environment.publishableKey,
      expect.objectContaining({ cookies: expect.any(Object) }),
    )
  })

  it('forwards getAll to the awaited cookie store', async () => {
    const { createServerSupabaseClient } = await import(
      '@/lib/supabase/server'
    )

    await createServerSupabaseClient()
    const options = createServerClient.mock.calls[0]?.[2]
    if (!options) throw new Error('Expected server client options')

    await options.cookies.getAll()

    expect(cookieStore.getAll).toHaveBeenCalledTimes(1)
  })

  it('forwards every setAll cookie with its options to cookieStore.set', async () => {
    const { createServerSupabaseClient } = await import(
      '@/lib/supabase/server'
    )
    const cookiesToSet = [
      {
        name: 'access-token',
        value: 'fake-access-token',
        options: { httpOnly: true, sameSite: 'lax' as const, maxAge: 300 },
      },
      {
        name: 'refresh-token',
        value: 'fake-refresh-token',
        options: { secure: true, path: '/account' },
      },
    ]

    await createServerSupabaseClient()
    const options = createServerClient.mock.calls[0]?.[2]
    if (!options) throw new Error('Expected server client options')

    await options.cookies.setAll(cookiesToSet, {
      'cache-control': 'private, no-store',
    })

    expect(cookieStore.set).toHaveBeenNthCalledWith(
      1,
      cookiesToSet[0].name,
      cookiesToSet[0].value,
      cookiesToSet[0].options,
    )
    expect(cookieStore.set).toHaveBeenNthCalledWith(
      2,
      cookiesToSet[1].name,
      cookiesToSet[1].value,
      cookiesToSet[1].options,
    )
  })

  it('creates a separate request-scoped client for every invocation', async () => {
    const { createServerSupabaseClient } = await import(
      '@/lib/supabase/server'
    )

    const first = await createServerSupabaseClient()
    const second = await createServerSupabaseClient()

    expect(cookies).toHaveBeenCalledTimes(2)
    expect(createServerClient).toHaveBeenCalledTimes(2)
    expect(first).not.toBe(second)
  })

  it('does not fetch or log during construction', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
    const logSpy = vi.spyOn(console, 'log')
    const infoSpy = vi.spyOn(console, 'info')
    const warnSpy = vi.spyOn(console, 'warn')
    const errorSpy = vi.spyOn(console, 'error')
    const { createServerSupabaseClient } = await import(
      '@/lib/supabase/server'
    )

    await createServerSupabaseClient()

    expect(fetchSpy).not.toHaveBeenCalled()
    expect(logSpy).not.toHaveBeenCalled()
    expect(infoSpy).not.toHaveBeenCalled()
    expect(warnSpy).not.toHaveBeenCalled()
    expect(errorSpy).not.toHaveBeenCalled()
  })
})
