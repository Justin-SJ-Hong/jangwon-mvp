// GET /api/health — DB 연결 확인용
import { getPool } from './_lib/db.js'
import { json } from './_lib/http.js'

export async function GET(): Promise<Response> {
  try {
    const { rows } = await getPool().query<{ now: string }>('select now()::text as now')
    return json({ ok: true, db: 'connected', serverTime: rows[0].now })
  } catch (err) {
    console.error('health check failed', err)
    return json({ ok: false, db: 'error' }, 503)
  }
}
