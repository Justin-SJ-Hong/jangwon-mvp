import './App.css'
import { PROGRAM, SEOWONS } from '../shared/catalog'
import { SURVEY_URL } from '../shared/links'
import Survey from './Survey'

const won = (n: number) => `${n.toLocaleString('ko-KR')}원`

function App() {
  const path = window.location.pathname.replace(/\/$/, '')
  if (path === '/survey') return <Survey />
  return <Home />
}

function Home() {
  const surveyHref = SURVEY_URL || '/survey'
  const external = (u: string) => (u.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})

  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">{PROGRAM.subtitle}</p>
        <h1>
          궁에서 붓들고
          <span className="hanja">壯元及第</span>
        </h1>
        <p className="lead">{PROGRAM.intro}</p>

        <dl className="facts">
          <div>
            <dt>시간</dt>
            <dd>
              {PROGRAM.schedule}
              <small>타임당 {PROGRAM.capacity}명</small>
            </dd>
          </div>
          <div>
            <dt>참가비</dt>
            <dd>
              {PROGRAM.priceUnit} {won(PROGRAM.price)}
              <small>{PROGRAM.priceNote}</small>
            </dd>
          </div>
          <div>
            <dt>장소</dt>
            <dd>
              {SEOWONS.map((s) => s.name).join(' · ')}
              <small>{PROGRAM.placeNote}</small>
            </dd>
          </div>
        </dl>
      </header>

      <section>
        <h2>운영 타임</h2>
        <ol className="timeline">
          {PROGRAM.slots.map((t) => (
            <li key={t.name}>
              <span className="time">{t.time}</span>
              <div>
                <strong>{t.name}</strong>
              </div>
            </li>
          ))}
        </ol>
        <p className="note">{PROGRAM.slotDesc}</p>
        <p className="note">{PROGRAM.rainPlan}</p>
      </section>

      <section>
        <h2>예선에서 결선까지</h2>
        <ol className="steps">
          {PROGRAM.steps.map((s, i) => (
            <li key={s.name}>
              <span className="num">{i + 1}</span>
              <strong>{s.name}</strong>
              <span>{s.place}</span>
              <small>{s.note}</small>
            </li>
          ))}
        </ol>
        <p className="prize">{PROGRAM.prize}</p>
        <p className="note">{PROGRAM.finalNote}</p>
      </section>

      <section>
        <h2>신청 후 안내</h2>
        <ul className="plain">
          {PROGRAM.followUp.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <footer className="cta">
        <a className="btn" href={surveyHref} {...external(surveyHref)}>
          의견 남기기
        </a>
        <p>일정·장소는 확정 전이며 신청이 아닙니다. 1분, 이름·연락처 없이 답할 수 있어요.</p>
      </footer>
    </main>
  )
}

export default App
