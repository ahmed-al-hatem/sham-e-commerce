import 'server-only'

import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

import { getSupabasePublicEnvironment } from '@/lib/env/supabase'

function isReadOnlyCookieStoreError(error: unknown) {
  return (
    error instanceof Error &&
    error.message.includes('Cookies can only be modified')
  )
}

export async function createServerSupabaseClient() {
  const cookieStore = await cookies()
  const { supabaseUrl, supabasePublishableKey } =
    getSupabasePublicEnvironment()

  return createServerClient(supabaseUrl, supabasePublishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll(cookiesToSet, headers) {
        void headers
        for (const { name, value, options } of cookiesToSet) {
          try {
            cookieStore.set(name, value, options)
          } catch (error) {
            if (!isReadOnlyCookieStoreError(error)) throw error
          }
        }
      },
    },
  })
}
