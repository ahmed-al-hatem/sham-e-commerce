import { existsSync, readFileSync, readdirSync } from 'node:fs'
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

  it('tracks the rehearsal creation migration as reviewed SQL', () => {
    const migrationsDirectory = resolve(root, 'supabase/migrations')

    expect(existsSync(migrationsDirectory)).toBe(true)

    const matches = readdirSync(migrationsDirectory).filter((name) =>
      /^\d+_p1_m4_rehearsal_create\.sql$/.test(name),
    )

    expect(matches).toHaveLength(1)

    expect(
      read(`supabase/migrations/${matches[0]}`).replace(/\r\n/g, '\n'),
    ).toBe(
      [
        'create table public.p1_m4_rehearsal (',
        '  seed_key text primary key,',
        '  seed_value text not null',
        ');',
        '',
        'alter table public.p1_m4_rehearsal enable row level security;',
        '',
        'revoke all on table public.p1_m4_rehearsal',
        'from public, anon, authenticated;',
        '',
      ].join('\n'),
    )
  })

  it('keeps the rehearsal seed deterministic and idempotent', () => {
    expect(
      read('supabase/rehearsal/p1-m4-seed.sql').replace(/\r\n/g, '\n'),
    ).toBe(
      [
        'insert into public.p1_m4_rehearsal (seed_key, seed_value)',
        "values ('workflow', 'verified')",
        'on conflict (seed_key) do update',
        'set seed_value = excluded.seed_value;',
        '',
      ].join('\n'),
    )
  })

  it('tracks the rehearsal cleanup as a forward migration', () => {
    const migrationsDirectory = resolve(root, 'supabase/migrations')

    const matches = readdirSync(migrationsDirectory).filter((name) =>
      /^\d+_p1_m4_rehearsal_cleanup\.sql$/.test(name),
    )

    expect(matches).toHaveLength(1)

    expect(
      read(`supabase/migrations/${matches[0]}`).replace(/\r\n/g, '\n'),
    ).toBe(['drop table public.p1_m4_rehearsal;', ''].join('\n'))
  })

  it('keeps canonical generated database types aligned with the cleaned state', () => {
    const generatedTypesPath = resolve(root, 'types/database.generated.ts')

    expect(existsSync(generatedTypesPath)).toBe(true)

    const generated = read('types/database.generated.ts').replace(/\r\n/g, '\n')

    expect(generated).not.toContain('p1_m4_rehearsal')
    expect(generated).toContain(
      ['Tables: {', '      [_ in never]: never', '    }'].join('\n'),
    )
  })
})
