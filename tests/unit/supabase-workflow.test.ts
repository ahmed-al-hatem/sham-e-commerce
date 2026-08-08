import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

const root = resolve(__dirname, '../..')
const read = (path: string) => readFileSync(resolve(root, path), 'utf8')

describe('Supabase migration, type, and seed workflow', () => {
  it('keeps the canonical seed entrypoint valid for the cleaned database state', () => {
    expect(read('supabase/seed.sql').replace(/\r\n/g, '\n')).toBe(
      [
        '-- Canonical Supabase seed entrypoint.',
        '-- No persistent seed data is defined until an approved domain milestone.',
        '',
      ].join('\n'),
    )
  })
})