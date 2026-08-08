import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

const root = resolve(__dirname, '../..')
const read = (path: string) => readFileSync(resolve(root, path), 'utf8')

describe('P1-M3 server boundaries', () => {
  it('protects server primitives with server-only imports', () => {
    for (const path of [
      'lib/server/result.ts',
      'lib/server/errors.ts',
      'lib/server/correlation.ts',
      'lib/server/logging.ts',
    ]) {
      expect(read(path), path).toMatch(/import ['"]server-only['"]?/)
    }
  })

  it('keeps the health route free of Supabase and domain imports', () => {
    const source = read('app/api/health/route.ts')

    expect(source).not.toMatch(/lib\/supabase|@supabase/)
    expect(source).not.toMatch(/lib\/(data|types|store-context)/)
    expect(source).not.toMatch(/SERVICE_ROLE|SECRET_KEY|sb_secret_|NEXT_PUBLIC_SUPABASE/)
  })
})
