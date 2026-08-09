import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

const root = resolve(__dirname, '../..')
const read = (path: string) => readFileSync(resolve(root, path), 'utf8')
const withoutSqlComments = (source: string) =>
  source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/--[^\r\n]*/g, '')

describe('P2-M1 identity schema repository contract', () => {
  it('records one minimal identity and profile migration without later-domain objects', () => {
    const migrationsDirectory = resolve(root, 'supabase/migrations')
    const matches = readdirSync(migrationsDirectory).filter((name) =>
      /_p2_m1_identity_profiles\.sql$/.test(name),
    )

    expect(matches).toHaveLength(1)

    const migration = withoutSqlComments(
      read(`supabase/migrations/${matches[0]}`),
    )

    expect(migration).toMatch(
      /\bcreate\s+type\s+public\.app_role\s+as\s+enum\s*\(\s*'customer'\s*,\s*'admin'\s*\)/i,
    )
    expect(migration).toMatch(/\bcreate\s+table\s+public\.profiles\b/i)
    expect(migration).toMatch(
      /\bid\s+uuid\s+primary\s+key\s+references\s+auth\.users\s*\(\s*id\s*\)\s+on\s+delete\s+cascade\b/i,
    )
    expect(migration).toMatch(
      /\brole\s+public\.app_role\s+not\s+null\s+default\s+'customer'\b/i,
    )
    expect(migration).toMatch(/\bdisplay_name\s+text\s+null\b/i)
    expect(migration).toMatch(
      /\bcreated_at\s+timestamptz\s+not\s+null\s+default\s+now\s*\(\s*\)/i,
    )
    expect(migration).toMatch(
      /\bupdated_at\s+timestamptz\s+not\s+null\s+default\s+now\s*\(\s*\)/i,
    )
    expect(migration).toMatch(
      /\balter\s+table\s+public\.profiles\s+enable\s+row\s+level\s+security\b/i,
    )
    expect(migration).toMatch(
      /\brevoke\s+all\s+on\s+table\s+public\.profiles\s+from\s+anon\s*,\s*authenticated\b/i,
    )
    expect(migration).toMatch(
      /\bgrant\s+select\s+on\s+table\s+public\.profiles\s+to\s+authenticated\b/i,
    )
    expect(migration).toMatch(
      /\bcreate\s+policy\s+"profiles_select_own"\s+on\s+public\.profiles\b/i,
    )
    expect(migration).toMatch(
      /\busing\s*\(\s*\(\s*select\s+auth\.uid\s*\(\s*\)\s*\)\s*=\s*id\s*\)/i,
    )

    for (const forbiddenObject of [
      'roles',
      'permissions',
      'role_permissions',
      'user_roles',
    ]) {
      expect(migration).not.toMatch(
        new RegExp(
          `\\b(?:create|alter|drop)\\s+(?:table|type|view|function|sequence|schema)\\s+(?:if\\s+(?:not\\s+)?exists\\s+)?(?:public\\.)?"?${forbiddenObject}"?\\b`,
          'i',
        ),
      )
    }

    expect(migration).not.toMatch(/\bcreate\s+(?:or\s+replace\s+)?trigger\b/i)
    for (const forbiddenToken of ['email', 'phone', 'address', 'payment']) {
      expect(migration).not.toMatch(new RegExp(`\\b${forbiddenToken}\\b`, 'i'))
    }
  })

  it('locks generated types to the P2-M1 identity boundary', () => {
    const types = read('types/database.generated.ts')

    expect(types).toContain('profiles')
    expect(types).toContain('app_role')
    expect(types).toContain('"customer" | "admin"')
    expect(types).toMatch(/Tables:\s*{[\s\S]*?\bprofiles:\s*{/)
    expect(types).toMatch(
      /Enums:\s*{[\s\S]*?\bapp_role:\s*"customer"\s*\|\s*"admin"/,
    )

    for (const laterDomainTable of [
      'products',
      'orders',
      'payments',
      'inventory',
      'coupons',
    ]) {
      expect(types).not.toMatch(
        new RegExp(`^\\s{6}${laterDomainTable}:\\s*{`, 'm'),
      )
    }
  })
})
