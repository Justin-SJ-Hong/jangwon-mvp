// 프로그램 예시 데이터. 화면(src)과 API(api)가 함께 쓴다.
// 주제가 바뀌면(예: 도도리파크) 이 파일만 바꾸면 되도록 화면 코드에 값을 박지 않는다.
// 토요일 오전에 일정·참가비·설명을 채운다. 정용훈 대표 확인 전까지 모두 "예시" 값이다.

export type Seowon = {
  id: string
  name: string
  region: string
}

/** 1차 예선 서원 7곳 (유네스코 제안용 구성 기준) */
export const PRELIM_SEOWONS: readonly Seowon[] = [
  { id: 'museong', name: '무성서원', region: '전북 정읍' },
  { id: 'pilam', name: '필암서원', region: '전남 장성' },
  { id: 'sosu', name: '소수서원', region: '경북 영주' },
  { id: 'byeongsan', name: '병산서원', region: '경북 안동' },
  { id: 'oksan', name: '옥산서원', region: '경북 경주' },
  { id: 'dodong', name: '도동서원', region: '대구 달성' },
  { id: 'namgye', name: '남계서원', region: '경남 함양' },
]
