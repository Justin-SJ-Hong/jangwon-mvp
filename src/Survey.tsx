import { useState } from 'react'
import { Choice, Field, Shell, useSubmit } from './Form'
import { SURVEY_OPTIONS as O } from '../shared/survey'

export default function Survey() {
  const { busy, error, done, submit } = useSubmit('survey')
  const [f, setF] = useState({ companion: '', region: '', price: '', when: '', noReason: '', quiz: '' })
  const [appeal, setAppeal] = useState<string[]>([])
  const set = <K extends keyof typeof f>(k: K, v: string) => setF((p) => ({ ...p, [k]: v }))
  const toggle = (v: string) => setAppeal((p) => (p.includes(v) ? p.filter((x) => x !== v) : [...p, v]))
  const ready = f.companion && f.region && f.price && f.when && appeal.length > 0

  if (done) {
    return (
      <Shell title="응답해 주셔서 고맙습니다">
        <p className="lead">남겨 주신 의견은 프로그램과 이 화면을 고치는 데 씁니다.</p>
        <p className="gap"><a className="btn" href="/">처음으로</a></p>
      </Shell>
    )
  }

  return (
    <Shell title="1분 설문" lead="이름과 연락처는 받지 않습니다. 일정·장소는 확정 전이고 신청이 아닙니다.">
      <form onSubmit={(e) => submit(e, { ...f, appeal })}>
        <Field label="1. 누구와 함께 가고 싶으세요?">
          <Choice name="companion" value={f.companion} onChange={(v) => set('companion', v)} options={O.companion} />
        </Field>
        <Field label="2. 사는 지역은?">
          <Choice name="region" value={f.region} onChange={(v) => set('region', v)} options={O.region} />
        </Field>
        <Field label="3. 참가비가 1팀 49,000원(지원 시 할인 예정)이면?">
          <Choice name="price" value={f.price} onChange={(v) => set('price', v)} options={O.price} />
        </Field>
        <Field label="4. 가장 끌리는 점은? (여러 개 선택 가능)">
          <div className="choices">
            {O.appeal.map(([v, label]) => (
              <label key={v} data-on={appeal.includes(v)}>
                <input type="checkbox" checked={appeal.includes(v)} onChange={() => toggle(v)} />
                {label}
              </label>
            ))}
          </div>
        </Field>
        <Field label="5. 언제 가고 싶으세요?">
          <Choice name="when" value={f.when} onChange={(v) => set('when', v)} options={O.when} />
        </Field>
        <Field label="6. 신청하지 않는다면 가장 큰 이유는? (선택)">
          <Choice name="noReason" value={f.noReason} onChange={(v) => set('noReason', f.noReason === v ? '' : v)} options={O.noReason} />
        </Field>
        <Field label="7. 방석퀴즈에 낼 문제 1개 (선택)">
          <textarea value={f.quiz} onChange={(e) => set('quiz', e.target.value)} maxLength={300} rows={3} placeholder="예: 서원에서 유생들이 공부하던 건물의 이름은?" />
        </Field>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="submit" disabled={busy || !ready}>{busy ? '보내는 중…' : '설문 보내기'}</button>
      </form>
    </Shell>
  )
}
