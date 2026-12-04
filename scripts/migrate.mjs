// db/migrations/*.sql 을 이름순으로 한 번씩 적용한다.
// 마이그레이션은 풀러를 거치지 않는 직결 주소(DATABASE_URL_UNPOOLED)로 돌린다.
// 사용: npm run db:migrate   (.env.local 을 읽는다)
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import pg from 'pg'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL
if (!url) {
  console.error('DATABASE_URL_UNPOOLED 가 없어요. `neon env pull` 로 .env.local 을 받아 주세요.')
  process.exit(1)
}

const client = new pg.Client({ connectionString: url })
await client.connect()
try {
  await client.query(`create table if not exists schema_migrations (
    name text primary key,
    applied_at timestamptz not null default now()
  )`)
  const dir = path.join(root, 'db', 'migrations')
  const files = (await readdir(dir)).filter((f) => f.endsWith('.sql')).sort()
  const { rows } = await client.query('select name from schema_migrations')
  const applied = new Set(rows.map((r) => r.name))

  for (const file of files) {
    if (applied.has(file)) {
      console.log(`skip  ${file}`)
      continue
    }
    const sql = await readFile(path.join(dir, file), 'utf8')
    await client.query('begin')
    try {
      await client.query(sql)
      await client.query('insert into schema_migrations (name) values ($1)', [file])
      await client.query('commit')
      console.log(`apply ${file}`)
    } catch (err) {
      await client.query('rollback')
      throw err
    }
  }
} finally {
  await client.end()
}
