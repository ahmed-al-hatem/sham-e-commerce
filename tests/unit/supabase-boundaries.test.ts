import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

const root = resolve(__dirname, '../..')
const read = (path: string) => readFileSync(resolve(root, path), 'utf8')
const sourceFilesUnder = (directory: string) => {
  const directoryPath = resolve(root, directory)
  if (!existsSync(directoryPath)) return []

  const files: string[] = []
  const visit = (path: string) => {
    for (const entry of readdirSync(path, { withFileTypes: true })) {
      const entryPath = resolve(path, entry.name)
      if (entry.isDirectory()) visit(entryPath)
      else if (/\.(?:[cm]?[jt]sx?)$/.test(entry.name)) files.push(entryPath)
    }
  }

  visit(directoryPath)
  return files
}

describe('Supabase client boundaries', () => {
  it("marks the server factory with the server-only import", () => {
    expect(read('lib/supabase/server.ts')).toMatch(/import ['"]server-only['"]?/)
  })

  it('keeps the browser factory free of server-only imports and secret configuration', () => {
    const source = read('lib/supabase/client.ts')

    expect(source).not.toMatch(/next\/headers/)
    expect(source).not.toMatch(/server-only/)
    expect(source).not.toMatch(/SERVICE_ROLE|SECRET_KEY|secret/i)
  })

  it('keeps application code from importing either factory', () => {
    const imports = /(?:from|import\s*\()\s*['"](?:@\/)?lib\/supabase\/(?:client|server)['"]/

    for (const path of ['app', 'components', 'hooks'].flatMap(sourceFilesUnder)) {
      expect(readFileSync(path, 'utf8'), path).not.toMatch(imports)
    }
  })

  it('pins the approved Supabase packages and excludes forbidden packages', () => {
    const packageJson = JSON.parse(read('package.json')) as {
      dependencies?: Record<string, string>
      devDependencies?: Record<string, string>
    }
    const dependencies = {
      ...packageJson.dependencies,
      ...packageJson.devDependencies,
    }

    expect(dependencies['@supabase/supabase-js']).toBe('2.110.7')
    expect(dependencies['@supabase/ssr']).toBe('0.12.3')

    for (const forbidden of [
      'supabase',
      '@supabase/auth-helpers-nextjs',
      'dotenv',
      'server-only',
    ]) {
      expect(dependencies).not.toHaveProperty(forbidden)
    }
  })

  it('has no forbidden Supabase project files', () => {
    for (const forbidden of [
      'proxy.ts',
      'middleware.ts',
      'supabase/config.toml',
      'supabase/migrations',
      'supabase/seed.sql',
    ]) {
      expect(existsSync(resolve(root, forbidden))).toBe(false)
    }
  })

  it('keeps browser-facing source free of privileged credentials', () => {
    const sources = [read('lib/supabase/client.ts')].concat(
      ['app', 'components', 'hooks']
        .flatMap(sourceFilesUnder)
        .map((path) => readFileSync(path, 'utf8')),
    )

    for (const forbidden of [
      'SUPABASE_SERVICE_ROLE_KEY',
      'SUPABASE_SECRET_KEY',
      'NEXT_PUBLIC_SUPABASE_SECRET_KEY',
      'sb_secret_',
    ]) {
      for (const source of sources) expect(source).not.toContain(forbidden)
    }
  })

  it('keeps .env.example limited to the two empty public variables', () => {
    expect(read('.env.example').replace(/\r\n/g, '\n')).toBe(
      'NEXT_PUBLIC_SUPABASE_URL=\nNEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=\n',
    )
  })
})
