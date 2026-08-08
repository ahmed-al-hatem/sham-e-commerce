import { createBrowserClient } from '@supabase/ssr'

import { getSupabasePublicEnvironment } from '@/lib/env/supabase'

export function createBrowserSupabaseClient() {
  const { supabaseUrl, supabasePublishableKey } =
    getSupabasePublicEnvironment()

  return createBrowserClient(supabaseUrl, supabasePublishableKey)
}
