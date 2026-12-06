// 설문 선택지. 화면(Survey.tsx)과 API(api/responses.ts)가 함께 쓴다. 값(앞)은 저장되고, 라벨(뒤)은 화면에 보인다.
type Opts = readonly (readonly [string, string])[]

export const SURVEY_OPTIONS = {
  companion: [['family', '가족·아이 동반'], ['friends', '친구·연인'], ['solo', '혼자'], ['group', '단체·학교']],
  region: [['daejeon_sejong', '대전·세종'], ['chungnam', '충남'], ['gyeongbuk', '경북'], ['seoul', '서울·수도권'], ['etc', '기타']],
  price: [['now', '바로 신청'], ['discount', '할인되면 신청'], ['burden', '부담된다']],
  appeal: [['guide', '서원 해설'], ['quiz', '방석퀴즈'], ['scholar', '유생 체험'], ['palace', '창덕궁 결선'], ['gold', '골드바 경품']],
  when: [['dec', '12월'], ['winter', '1~2월 겨울방학'], ['spring', '봄'], ['undecided', '미정']],
  noReason: [['distance', '거리'], ['price', '가격'], ['schedule', '일정'], ['format', '경연 형식'], ['etc', '기타']],
} as const satisfies Record<string, Opts>
