import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

const root = resolve(__dirname, '../..')
const read = (path: string) => readFileSync(resolve(root, path), 'utf8')

const skipSqlLiteral = (source: string, opening: number) => {
  const quote = source[opening]

  if (quote === '$') {
    const tag = source.slice(opening).match(/^\$[A-Za-z_][A-Za-z0-9_]*\$|^\$\$/)?.[0]
    if (tag) {
      const closing = source.indexOf(tag, opening + tag.length)
      return closing === -1 ? source.length : closing + tag.length
    }
  }

  if (quote !== "'" && quote !== '"' && quote !== '`') return opening + 1

  for (let index = opening + 1; index < source.length; index += 1) {
    if (source[index] === '\\') {
      index += 1
      continue
    }
    if (source[index] !== quote) continue
    if (source[index + 1] === quote) {
      index += 1
      continue
    }
    return index + 1
  }

  return source.length
}

const stripSqlComments = (source: string) => {
  let result = ''

  for (let index = 0; index < source.length; ) {
    const character = source[index]

    if (character === "'" || character === '"' || character === '$') {
      const next = skipSqlLiteral(source, index)
      result += source.slice(index, next)
      index = next
      continue
    }

    if (source.startsWith('--', index)) {
      const lineEnd = source.indexOf('\n', index)
      if (lineEnd === -1) break
      result += '\n'
      index = lineEnd + 1
      continue
    }

    if (source.startsWith('/*', index)) {
      let depth = 1
      result += ' '
      index += 2
      while (index < source.length && depth > 0) {
        if (source.startsWith('/*', index)) {
          depth += 1
          index += 2
        } else if (source.startsWith('*/', index)) {
          depth -= 1
          index += 2
        } else {
          if (source[index] === '\n') result += '\n'
          index += 1
        }
      }
      continue
    }

    result += character
    index += 1
  }

  return result
}

const findClosingDelimiter = (
  source: string,
  opening: number,
  open: string,
  close: string,
) => {
  let depth = 0

  for (let index = opening; index < source.length; index += 1) {
    if (source.startsWith('//', index)) {
      const lineEnd = source.indexOf('\n', index)
      index = lineEnd === -1 ? source.length : lineEnd
      continue
    }
    if (source.startsWith('/*', index)) {
      const commentEnd = source.indexOf('*/', index + 2)
      index = commentEnd === -1 ? source.length : commentEnd + 1
      continue
    }
    if (
      source[index] === "'" ||
      source[index] === '"' ||
      source[index] === '`' ||
      source[index] === '$'
    ) {
      index = skipSqlLiteral(source, index) - 1
      continue
    }
    if (source[index] === open) depth += 1
    if (source[index] !== close) continue
    depth -= 1
    if (depth === 0) return index
  }

  throw new Error(`Unclosed ${open} delimiter in repository contract artifact`)
}

const extractObjectBlock = (source: string, pattern: RegExp, label: string) => {
  const match = pattern.exec(source)
  if (!match || match.index === undefined) {
    throw new Error(`Missing ${label} object block in generated database types`)
  }

  const opening = match.index + match[0].lastIndexOf('{')
  const closing = findClosingDelimiter(source, opening, '{', '}')
  return source.slice(opening + 1, closing)
}

const extractProfilesTableBody = (migration: string) => {
  const match = /\bcreate\s+table\s+(?:if\s+not\s+exists\s+)?public\."?profiles"?\s*\(/i.exec(
    migration,
  )
  if (!match || match.index === undefined) {
    throw new Error('Missing public.profiles CREATE TABLE block')
  }

  const opening = match.index + match[0].lastIndexOf('(')
  const closing = findClosingDelimiter(migration, opening, '(', ')')
  return migration.slice(opening + 1, closing)
}

const extractStatement = (source: string, pattern: RegExp, label: string) => {
  const match = pattern.exec(source)
  if (!match || match.index === undefined) {
    throw new Error(`Missing ${label} statement`)
  }

  for (let index = match.index; index < source.length; index += 1) {
    if (source[index] === "'" || source[index] === '"' || source[index] === '$') {
      index = skipSqlLiteral(source, index) - 1
      continue
    }
    if (source[index] === ';') return source.slice(match.index, index + 1)
  }

  return source.slice(match.index)
}

const sqlStatements = (source: string) => {
  const statements: string[] = []
  let statementStart = 0

  for (let index = 0; index < source.length; index += 1) {
    if (source[index] === "'" || source[index] === '"' || source[index] === '$') {
      index = skipSqlLiteral(source, index) - 1
      continue
    }
    if (source[index] !== ';') continue
    statements.push(source.slice(statementStart, index + 1))
    statementStart = index + 1
  }

  if (source.slice(statementStart).trim()) statements.push(source.slice(statementStart))
  return statements
}

describe('P2-M1 identity schema repository contract', () => {
  it('records one minimal identity and profile migration without later-domain objects', () => {
    const migrationsDirectory = resolve(root, 'supabase/migrations')
    const matches = readdirSync(migrationsDirectory).filter((name) =>
      /_p2_m1_identity_profiles\.sql$/.test(name),
    )

    expect(matches).toHaveLength(1)

    const migration = stripSqlComments(
      read(`supabase/migrations/${matches[0]}`),
    )
    const profilesTable = extractProfilesTableBody(migration)

    expect(migration).toMatch(
      /\bcreate\s+type\s+public\.app_role\s+as\s+enum\s*\(\s*'customer'\s*,\s*'admin'\s*\)/i,
    )
    expect(profilesTable).toMatch(
      /(?:^|,)\s*id\s+uuid\s+primary\s+key\s+references\s+auth\.users\s*\(\s*id\s*\)\s+on\s+delete\s+cascade\b/i,
    )
    expect(profilesTable).toMatch(
      /(?:^|,)\s*role\s+public\.app_role\s+not\s+null\s+default\s+'customer'\b/i,
    )
    expect(profilesTable).toMatch(/(?:^|,)\s*display_name\s+text\s+null\b/i)
    expect(profilesTable).toMatch(
      /(?:^|,)\s*created_at\s+timestamptz\s+not\s+null\s+default\s+now\s*\(\s*\)/i,
    )
    expect(profilesTable).toMatch(
      /(?:^|,)\s*updated_at\s+timestamptz\s+not\s+null\s+default\s+now\s*\(\s*\)/i,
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

    const ownSelectPolicy = extractStatement(
      migration,
      /\bcreate\s+policy\s+"profiles_select_own"\s+on\s+public\.profiles\b/i,
      'profiles_select_own policy',
    )
    expect(ownSelectPolicy).toMatch(/\bfor\s+select\b/i)
    expect(ownSelectPolicy).toMatch(/\bto\s+authenticated\b/i)
    expect(ownSelectPolicy).toMatch(
      /\busing\s*\(\s*\(\s*select\s+auth\.uid\s*\(\s*\)\s*\)\s*=\s*id\s*\)/i,
    )

    for (const statement of sqlStatements(migration)) {
      const isProfilesGrant = /\bgrant\b[\s\S]*?\bon\s+(?:table\s+)?public\."?profiles"?\b/i.test(
        statement,
      )
      const grantsClientRole = /\bto\s+(?:[^;]*\b)?(?:anon|authenticated|public)\b/i.test(
        statement,
      )
      const grantsWritePrivilege = /\b(?:insert|update|delete|all)(?:\s+privileges)?\b/i.test(
        statement,
      )

      expect(isProfilesGrant && grantsClientRole && grantsWritePrivilege).toBe(false)
    }

    for (const forbiddenObject of [
      'roles',
      'permissions',
      'role_permissions',
      'user_roles',
    ]) {
      const identifier = `(?:public\\.)?"?${forbiddenObject}"?`
      const objectKind =
        '(?:table|type|view|materialized\\s+view|function|procedure|sequence|schema|index|policy)'

      expect(migration).not.toMatch(
        new RegExp(
          `\\bcreate\\s+(?:or\\s+replace\\s+)?(?:temporary\\s+|temp\\s+|unlogged\\s+)?(?:unique\\s+)?${objectKind}\\s+(?:concurrently\\s+)?(?:if\\s+not\\s+exists\\s+)?${identifier}\\b`,
          'i',
        ),
      )
      expect(migration).not.toMatch(
        new RegExp(
          `\\balter\\s+${objectKind}\\s+(?:if\\s+exists\\s+)?(?:only\\s+)?${identifier}\\b`,
          'i',
        ),
      )
      expect(migration).not.toMatch(
        new RegExp(
          `\\balter\\s+${objectKind}[\\s\\S]*?\\brename\\s+to\\s+"?${forbiddenObject}"?\\b`,
          'i',
        ),
      )
      expect(migration).not.toMatch(
        new RegExp(
          `\\brename\\s+(?:${objectKind}\\s+)?${identifier}\\s+to\\s+"?${forbiddenObject}"?\\b`,
          'i',
        ),
      )
      expect(migration).not.toMatch(
        new RegExp(
          `\\bdrop\\s+${objectKind}\\s+(?:concurrently\\s+)?(?:if\\s+exists\\s+)?(?:${identifier}\\b|[^;]*,\\s*${identifier}\\b)`,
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
    const database = extractObjectBlock(
      types,
      /export\s+type\s+Database\s*=\s*{/,
      'Database',
    )
    const publicSchema = extractObjectBlock(
      database,
      /(?:^|\n)\s*public\s*:\s*{/,
      'Database.public',
    )
    const tables = extractObjectBlock(
      publicSchema,
      /(?:^|\n)\s*Tables\s*:\s*{/,
      'Database.public.Tables',
    )
    const enums = extractObjectBlock(
      publicSchema,
      /(?:^|\n)\s*Enums\s*:\s*{/,
      'Database.public.Enums',
    )

    expect(tables).toMatch(/(?:^|\n)\s*profiles\s*:\s*{/)
    expect(enums).toMatch(
      /(?:^|\n)\s*app_role\s*:\s*"customer"\s*\|\s*"admin"\s*(?:\n|$)/,
    )

    for (const laterDomainTable of [
      'products',
      'orders',
      'payments',
      'inventory',
      'coupons',
    ]) {
      expect(tables).not.toMatch(
        new RegExp(`(?:^|\\n)\\s*${laterDomainTable}\\s*:\\s*{`),
      )
    }
  })
})
