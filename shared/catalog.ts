// 프로그램 데이터. 화면(src)과 API(api)가 함께 쓴다.
// 12/5 대표님과 정한 내용. 확정되지 않은 값은 null 또는 후보로 둔다.

export type Session = {
  id: string
  seowonId: string
  /** YYYY-MM-DD */
  date: string
  start: string
  end: string
}

export type Seowon = {
  id: string
  name: string
  region: string
  parking: string
}

export const PROGRAM = {
  title: '궁에서 붓들고 壯元及第',
  subtitle: '예선 시범 운영 · 서원 과거시험 체험',
  /** 장소 설명. 세계유산 등재는 사실 표기, 협력 관계로 읽히지 않게 로고는 쓰지 않는다 */
  placeNote: '유네스코 세계유산 「한국의 서원」 · 시범 운영 회차, 일정은 확정되는 대로 공지',
  /** 1팀 참가비(원). 지원이 확정되면 할인 예정. 금액은 조정 가능(12/5 대표님) */
  price: 49000,
  priceUnit: '1팀',
  priceNote: '지원이 확정되면 할인 예정',
  /** 팀 인원 상한은 유연하게 조정 가능. 확정 전 */
  teamSize: null as number | null,
  schedule: '일요일 · 하루 2타임',
  rainPlan: '비 오는 날에는 서원 안에서 진행합니다.',
  intro: '유생이 되어 서원에서 과거시험을 치릅니다. 듣고, 문제를 내고, 함께 맞혀 보세요.',
  /** 12/5 대표님 운영 방식 그림. 후반 13:30 확정(12/5 대표님) */
  slots: [
    { name: '전반', time: '11:00 ~ 12:30' },
    { name: '후반', time: '13:30 ~ 15:00' },
  ],
  /** 타임당 정원(명). 팀 단위 참가비와의 관계는 확인 필요 */
  capacity: 20,
  slotDesc:
    '서원 해설과 방석퀴즈로 이루어집니다. 참가자가 신청할 때 한 문제씩 내고, 모두가 낸 문제로 함께 겨룹니다. 그래서 누구나 적어도 한 문제는 답을 알고 시작합니다. 타임마다 장원·방안·탐화 3명이 본선에 진출합니다.',
  steps: [
    { name: '예선', place: '서원 · 매주 일요일', note: '4주간 총 24명 선발' },
    { name: '본선', place: '매달 하루 토요일', note: '예선 선발 24명 · 월별 2명 결선 진출' },
    { name: '결선', place: '매년 하루 토요일', note: '창덕궁 · 결선 24명 · 협의 예정' },
  ],
  finalNote: '본선과 창덕궁 결선은 협의 중이며, 확정되면 따로 안내드립니다.',
  /** 12/5 대표님 확정. 중량은 미정이라 금액 상당으로만 표기 */
  prize: '결선 우승자에게 골드바(100만 원 상당)를 드립니다. 제세공과금은 본인 부담입니다.',
  /** 신청 후 안내 */
  followUp: [
    '신청 후 확인 문자를 드립니다.',
    '투어 1주 전에 일정 안내 문자를 보내드립니다.',
    '투어 3일 전에 미팅 장소·주차 안내 문자를 보내드립니다.',
  ],
} as const

/** 후보 서원. 회차에 쓸 서원은 대표님 확정 전 */
export const SEOWONS: readonly Seowon[] = [
  { id: 'donam', name: '돈암서원', region: '충남 논산', parking: '서원 주차장 이용 가능' },
  { id: 'dosan', name: '도산서원', region: '경북 안동', parking: '서원 주차장 이용 가능' },
]

/** 회차: 서원·날짜 미정이라 비워 둔다. 확정되면 채운다. */
export const SESSIONS: readonly Session[] = []
