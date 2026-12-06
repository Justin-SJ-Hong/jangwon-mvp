// POST /api/responses — 예약(사전 신청)·설문 응답 저장. 로그인 없음.
import { getPool } from './_lib/db.js'
import { fail, json, readJson } from './_lib/http.js'
import { SURVEY_OPTIONS } from '../shared/survey.js'

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const pick = (v: unknown, allowed: readonly string[]) => (typeof v === 'string' && allowed.includes(v) ? v : '')

export async function POST(request: Request): Promise<Response> {
  const body = await readJson(request)
  if (!body) return fail(400, '요청 형식이 올바르지 않아요.')

  let kind: 'reservation' | 'survey'
  let data: Record<string, unknown>

  if (body.kind === 'reservation') {
    const name = text(body.name, 40)
    const phone = text(body.phone, 20).replace(/[^0-9+-]/g, '')
    const team = Number(body.teamSize)
    if (!name) return fail(400, '이름을 적어 주세요.')
    if (phone.replace(/\D/g, '').length < 9) return fail(400, '연락처를 확인해 주세요.')
    if (!Number.isInteger(team) || team < 1 || team > 20) return fail(400, '팀 인원을 확인해 주세요.')
    if (body.consent !== true) return fail(400, '개인정보 수집·이용에 동의해 주세요.')
    kind = 'reservation'
    data = {
      name,
      phone,
      teamSize: team,
      seowon: pick(body.seowon, ['donam', 'dosan', 'any']) || 'any',
      slot: pick(body.slot, ['first', 'second', 'any']) || 'any',
      companion: pick(body.companion, ['family', 'friends', 'group', 'etc']) || 'etc',
      memo: text(body.memo, 300),
      consent: true,
    }
  } else if (body.kind === 'survey') {
    const one = (key: keyof typeof SURVEY_OPTIONS) => pick(body[key], SURVEY_OPTIONS[key].map(([v]) => v))
    const companion = one('companion')
    const region = one('region')
    const price = one('price')
    const when = one('when')
    const allowedAppeal = SURVEY_OPTIONS.appeal.map(([v]) => v) as string[]
    const appeal = Array.isArray(body.appeal)
      ? [...new Set(body.appeal.filter((v): v is string => typeof v === 'string' && allowedAppeal.includes(v)))]
      : []
    if (!companion || !region || !price || !when || appeal.length === 0) return fail(400, '필수 질문에 모두 답해 주세요.')
    kind = 'survey'
    data = { companion, region, price, appeal, when, noReason: one('noReason'), quiz: text(body.quiz, 300) }
  } else {
    return fail(400, '알 수 없는 요청이에요.')
  }

  try {
    await getPool().query('insert into responses (kind, data) values ($1, $2)', [kind, data])
    return json({ ok: true }, 201)
  } catch (err) {
    console.error('responses insert failed', err)
    return fail(500, '저장하지 못했어요. 잠시 뒤 다시 시도해 주세요.')
  }
}
