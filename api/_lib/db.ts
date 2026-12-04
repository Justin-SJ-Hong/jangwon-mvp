// Postgres 연결. Vercel(Fluid compute)에서는 node-postgres 풀 + attachDatabasePool 이 권장 방식이다.
// 앱 트래픽은 풀러 주소(DATABASE_URL)를 쓴다.
import { parseEnv } from '@neon/env'
import { attachDatabasePool } from '@vercel/functions'
import pg from 'pg'
import neonConfig from '../../neon.js'

const globalForPool = globalThis as unknown as { __jangwonPool?: pg.Pool }

export function getPool(): pg.Pool {
  if (!globalForPool.__jangwonPool) {
    const { postgres } = parseEnv(neonConfig, ['DATABASE_URL'])
    const pool = new pg.Pool({ connectionString: postgres.databaseUrl, max: 5 })
    attachDatabasePool(pool)
    globalForPool.__jangwonPool = pool
  }
  return globalForPool.__jangwonPool
}
