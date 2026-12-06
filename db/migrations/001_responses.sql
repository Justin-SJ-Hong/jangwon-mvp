-- 예약(사전 신청)과 설문 응답. 항목이 바뀌기 쉬워 data 는 jsonb 로 둔다.
create table if not exists responses (
  id bigserial primary key,
  kind text not null check (kind in ('reservation', 'survey')),
  data jsonb not null,
  created_at timestamptz not null default now()
);
create index if not exists responses_kind_created_idx on responses (kind, created_at desc);
