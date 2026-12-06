import { useState } from 'react'
import { PROGRAM, SEOWONS } from '../shared/catalog'
import { Choice, Field, Shell, useSubmit } from './Form'

export default function Reserve() {
  const { busy, error, done, submit } = useSubmit('reservation')
  const [f, setF] = useState({
    name: '', phone: '', teamSize: '2', seowon: 'any', slot: 'any', companion: 'family', memo: '', consent: false,
  })
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((p) => ({ ...p, [k]: v }))

  if (done) {
    return (
      <Shell title="예약 신청이 접수됐어요">
        <p className="lead">서원과 날짜가 확정되면 남겨 주신 연락처로 먼저 안내드립니다. 아직 결제나 확정은 아니에요.</p>
        <p className="note">{PROGRAM.followUp.join(' ')}</p>
        <p className="gap"><a className="btn" href="/survey">1분 설문 남기기</a></p>
      </Shell>
    )
  }

  return (
    <Shell title="예약 신청" lead="서원과 날짜가 확정되기 전이라, 지금은 희망을 받는 사전 신청이에요. 결제는 하지 않습니다.">
      <form onSubmit={(e) => submit(e, { ...f, teamSize: Number(f.teamSize) })}>
        <Field label="대표 참가자 이름">
          <input value={f.name} onChange={(e) => set('name', e.target.value)} maxLength={40} required autoComplete="name" />
        </Field>
        <Field label="연락처 (확정·일정 안내 문자용)">
          <input value={f.phone} onChange={(e) => set('phone', e.target.value)} inputMode="tel" maxLength={20} required autoComplete="tel" placeholder="010-0000-0000" />
        </Field>
        <Field label="팀 인원 (1팀 참가비 49,000원 기준)">
          <input type="number" min={1} max={20} value={f.teamSize} onChange={(e) => set('teamSize', e.target.value)} required />
        </Field>
        <Field label="누구와 오시나요">
          <Choice name="companion" value={f.companion} onChange={(v) => set('companion', v)}
            options={[['family', '가족'], ['friends', '친구'], ['group', '단체'], ['etc', '기타']]} />
        </Field>
        <Field label="가고 싶은 서원">
          <Choice name="seowon" value={f.seowon} onChange={(v) => set('seowon', v)}
            options={[...SEOWONS.map((s) => [s.id, `${s.name} (${s.region})`] as const), ['any', '상관없음']]} />
        </Field>
        <Field label="희망 타임 (일요일)">
          <Choice name="slot" value={f.slot} onChange={(v) => set('slot', v)}
            options={[['first', `전반 ${PROGRAM.slots[0].time}`], ['second', `후반 ${PROGRAM.slots[1].time}`], ['any', '상관없음']]} />
        </Field>
        <Field label="하고 싶은 말 (선택)">
          <textarea value={f.memo} onChange={(e) => set('memo', e.target.value)} maxLength={300} rows={3} />
        </Field>
        <label className="consent">
          <input type="checkbox" checked={f.consent} onChange={(e) => set('consent', e.target.checked)} required />
          <span>개인정보 수집·이용에 동의합니다. (항목: 이름, 연락처, 신청 내용 / 목적: 신청 확인·일정 안내 / 보관: 행사 종료 후 파기)</span>
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="submit" disabled={busy}>{busy ? '보내는 중…' : '예약 신청하기'}</button>
      </form>
    </Shell>
  )
}
