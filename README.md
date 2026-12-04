# 궁에서 붓들고 壯元及第 — MVP

Vite(React) 화면 + `api/` 서버 함수(Vercel) + Neon Postgres.
지금은 해커톤 전 **빈 프로젝트**다. 배포가 열리는지와 DB 연결만 확인한다.

## 로컬 실행

```bash
npm install
neon env pull        # .env.local 에 DATABASE_URL 등을 받아 온다 (처음 한 번)
npm run db:migrate   # db/migrations/*.sql 적용 (지금은 비어 있음)
npm run dev          # 화면과 /api 가 함께 뜬다
```

## 구조

| 경로 | 내용 |
|---|---|
| `src/` | 화면 |
| `shared/catalog.ts` | 프로그램 예시 데이터 (화면과 API 공용). 토요일 오전에 채운다 |
| `api/health.ts` | `GET /api/health` DB 연결 확인 |
| `api/_lib/` | DB 풀, JSON 응답 도우미 (Vercel 은 `_` 로 시작하는 파일을 함수로 만들지 않는다) |
| `db/migrations/` | 스키마 SQL. `001_...sql` 처럼 이름순으로 한 번씩 적용된다 |
| `scripts/migrate.mjs` | 마이그레이션 실행기 (직결 주소 `DATABASE_URL_UNPOOLED` 사용) |
| `neon.ts`, `.neon` | Neon 프로젝트 설정 |

로컬에서는 `vite.config.ts` 의 개발용 플러그인이 `/api/*` 를 `api/*.ts` 의 `GET`/`POST` 함수로 넘기고,
배포에서는 Vercel 이 `api/` 폴더를 서버 함수로 실행한다.

## 해커톤 당일 할 일 (context/BRIEF.md 의 MVP 플랜)

1. 메인, 프로그램 목록·상세 화면. 상세 화면 조회 수를 개인정보 없이 기록한다(방문 통계). 신청 전환율 계산에 쓴다
2. 신청 폼과 저장: `db/migrations/001_applications.sql` 추가 →
   `api/applications.ts` 에 `POST` 작성. 신청 데이터는 프로그램, 이름, 연락처, 인원, 희망 날짜, 동반 유형, 신청 시각
3. 신청 완료 화면 → 배포 → 데모 글
4. 시간이 남으면 신청 현황 페이지: `api/applications.ts` 에 `GET` 추가.
   비밀번호는 `ADMIN_PASSWORD` 환경변수에 두고 요청 헤더로 받는다(URL 쿼리 금지). 목록 + CSV 내려받기

## Vercel 배포

- 주소: https://jangwon-mvp.vercel.app (프로젝트 `jangwon-mvp`, 12/4 빈 프로젝트 배포·`/api/health` 확인)
- 저장소: https://github.com/Justin-SJ-Hong/jangwon-mvp (**공개**, 이 `app/` 폴더만 올린다. `context/`·녹취·사진은 올리지 않는다)
- 다시 배포: `main` 에 push 하면 Vercel 이 자동으로 배포한다(12/4 연결). 급하면 이 폴더에서 `npx vercel deploy --prod`
- 환경변수: `DATABASE_URL` 은 Production·Preview 에 넣어 두었다. 신청 현황 페이지를 만들면 `ADMIN_PASSWORD` 도 넣고 다시 배포한다.
- `vercel env pull` 은 쓰지 않는다. 로컬 `.env.local` 의 Neon 값을 덮어쓴다.
