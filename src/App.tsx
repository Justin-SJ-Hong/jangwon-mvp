import { useEffect, useState } from 'react'
import './App.css'

type Health = { ok: boolean; db: string; serverTime?: string }

// 빈 프로젝트 화면: 배포가 열리는지와 DB 연결만 확인한다.
// 메인·목록·상세·신청·완료 화면은 해커톤 당일에 만든다.
function App() {
  const [health, setHealth] = useState<Health | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/health')
      .then((r) => r.json() as Promise<Health>)
      .then(setHealth)
      .catch(() => setError('API에 연결하지 못했어요.'))
  }, [])

  return (
    <main className="shell">
      <h1>궁에서 붓들고 壯元及第</h1>
      <p className="lead">유생이 되어 서원과 궁궐에서 과거시험을 치르는 참여형 역사문화 체험</p>
      <p className="status" data-ok={health?.ok ?? false}>
        {error ?? (health ? (health.ok ? 'DB 연결됨' : 'DB 연결 실패') : 'DB 확인 중…')}
      </p>
    </main>
  )
}

export default App
