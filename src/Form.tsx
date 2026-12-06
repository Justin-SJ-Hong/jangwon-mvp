import { useState, type FormEvent, type ReactNode } from 'react'

export function Shell({ title, lead, children }: { title: string; lead?: string; children: ReactNode }) {
  return (
    <main className="page">
      <a className="back" href="/">← 처음으로</a>
      <h1 className="form-title">{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </main>
  )
}

export function Choice({
  name, options, value, onChange,
}: { name: string; options: readonly (readonly [string, string])[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="choices" role="radiogroup">
      {options.map(([v, label]) => (
        <label key={v} data-on={value === v}>
          <input type="radio" name={name} value={v} checked={value === v} onChange={() => onChange(v)} />
          {label}
        </label>
      ))}
    </div>
  )
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="field">
      <span className="label">{label}</span>
      {children}
    </div>
  )
}

/** 폼 제출 공통 처리. 성공하면 done=true. */
export function useSubmit(kind: 'reservation' | 'survey') {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  async function submit(e: FormEvent, payload: Record<string, unknown>) {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    try {
      const res = await fetch('/api/responses', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ kind, ...payload }),
      })
      if (res.ok) setDone(true)
      else setError(((await res.json().catch(() => null)) as { error?: string } | null)?.error ?? '저장하지 못했어요.')
    } catch {
      setError('네트워크 오류예요. 다시 시도해 주세요.')
    } finally {
      setBusy(false)
    }
  }
  return { busy, error, done, submit }
}
