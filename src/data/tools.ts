export type LinkGroup = '구글 스프레드시트' | '구글 폼' | '구글 독스' | '패들렛' | '캔바' | '학교 공식';

export interface CollabLinkItem {
  id: string;
  group: LinkGroup;
  timing: string;
  title: string;
  description: string;
  url: string;
  caution?: string;
}

export const COLLAB_LINKS: CollabLinkItem[] = [
  // 구글 스프레드시트 (7)
  {
    id: 'sheet-1st-kinder',
    group: '구글 스프레드시트',
    timing: '3월',
    title: '1차 수요조사 결과 — 유치원',
    description: '유치원(사랑반) 1차 구입 희망 조사 실시간 응답 시트',
    url: 'https://docs.google.com/spreadsheets/d/1ZQpXA3f_AtshJTZD45CQYTX6zCGNNNSZEIY699QGCBg/edit?usp=sharing',
  },
  {
    id: 'sheet-1st-6',
    group: '구글 스프레드시트',
    timing: '3월',
    title: '1차 수요조사 결과 — 초등 6학년',
    description: '6학년 1차 구입 희망 조사 실시간 응답 시트',
    url: 'https://docs.google.com/spreadsheets/d/1hzRdRtxWExLeirpWQn4M2tchp7-5pMnR599nJqynwfs/edit?usp=sharing',
  },
  {
    id: 'sheet-1st-9',
    group: '구글 스프레드시트',
    timing: '3월',
    title: '1차 수요조사 결과 — 중등 9학년',
    description: '9학년 1차 구입 희망 조사 실시간 응답 시트',
    url: 'https://docs.google.com/spreadsheets/d/1MjBbSQay4HEQ7OGTmd6ybDb8I0-QTrrjIA0BzOmpUOI/edit?usp=sharing',
  },
  {
    id: 'sheet-1st-12',
    group: '구글 스프레드시트',
    timing: '3월',
    title: '1차 수요조사 결과 — 고등 12학년',
    description: '12학년 1차 구입 희망 조사 실시간 응답 시트',
    url: 'https://docs.google.com/spreadsheets/d/1u-5WPBI9ekqAh26zWXVXn3DMMv9gH1lnqGgXtRJQvrk/edit?usp=sharing',
  },
  {
    id: 'sheet-plan',
    group: '구글 스프레드시트',
    timing: '3월',
    title: '학년별 졸업앨범 구성안(면수) 협의 시트',
    description: '사전 견적 및 제품사양서 작성용 학년별 페이지 구성표',
    url: 'https://docs.google.com/spreadsheets/d/1VWRproBljfrhg7W0MehLP5Sy7qSU4KRBFtH3eXiPdJs/edit?usp=sharing',
  },
  {
    id: 'sheet-shoot',
    group: '구글 스프레드시트',
    timing: '4월',
    title: '학년별 졸업앨범 촬영 일정 협의 시트',
    description: '유·초·중·고 촬영 날짜 중복 방지 및 일괄 내부결재용 협의표',
    url: 'https://docs.google.com/spreadsheets/d/1BXBhdXTRvKCzTtFSWYjolZL34L7JOEf7q_rk5lu3ypk/edit?usp=sharing',
  },
  {
    id: 'sheet-final',
    group: '구글 스프레드시트',
    timing: '11월',
    title: '최종 졸업앨범 구입자 명단 취합 시트',
    description: '스쿨뱅킹 징수 전 유·6·9·12학년 최종 구입 O/X 취합 마스터 시트',
    url: 'https://docs.google.com/spreadsheets/d/1iheLiOoFNb4IzimmHlMZElaGcn2QVtHLIAoU2U7Y3LY/edit?usp=sharing',
  },

  // 구글 폼 (4)
  {
    id: 'form-kinder',
    group: '구글 폼',
    timing: '3월',
    title: '1차 구입 희망 조사 설문 — 유치원',
    description: '2026 유치원 졸업 기념(액자/사진형) 수요조사 설문',
    url: 'https://forms.gle/9ctpR8W3twf5NiJXA',
  },
  {
    id: 'form-6',
    group: '구글 폼',
    timing: '3월',
    title: '1차 구입 희망 조사 설문 — 초등 6학년',
    description: '2026 초등 6학년 1차 수요조사 설문',
    url: 'https://forms.gle/JfZH1JyohvBCGnSW8',
  },
  {
    id: 'form-9',
    group: '구글 폼',
    timing: '3월',
    title: '1차 구입 희망 조사 설문 — 중등 9학년',
    description: '2026 중등 9학년 1차 수요조사 설문',
    url: 'https://forms.gle/EwtUPs3Bz7nnmZ3B7',
  },
  {
    id: 'form-12',
    group: '구글 폼',
    timing: '3월',
    title: '1차 구입 희망 조사 설문 — 고등 12학년',
    description: '2026 고등 12학년 1차 수요조사 설문',
    url: 'https://forms.gle/hF1EEoKHiRFyM5L28',
  },

  // 구글 독스 (2)
  {
    id: 'docs-schedule',
    group: '구글 독스',
    timing: '9~12월',
    title: '2026 2학기 졸업앨범 추진 일정표',
    description: '편입생 촬영·편집·1/2차 검수·최종 희망조사·납부·납품 전체 일정표',
    url: 'https://docs.google.com/document/d/1P-7n671ThCfByL4YohIJBXzLCRMWopxCC_cEV0eqAhM/edit?usp=sharing',
  },
  {
    id: 'docs-checklist',
    group: '구글 독스',
    timing: '11월',
    title: '9학년 1차 시안 검수 체크리스트 (학생·담임용)',
    description: '인쇄 배부용 1차 시안 검수 체크리스트 원본 구글 독스',
    url: 'https://docs.google.com/document/d/1zA2BM07hWaGyR7LOx_xagXN1PvIutJxFxMTvgrQLt4E/edit?usp=sharing',
  },

  // 패들렛 (1)
  {
    id: 'padlet-9',
    group: '패들렛',
    timing: '5~10월',
    title: '2026 9학년 학급 활동·기타 사진 모으기',
    description: '반별 일상·행사 활동사진을 학생·교사가 간편하게 올리는 Padlet 보드',
    url: 'https://padlet.com/kis_mid_sw/2026-9-s024wyxr8md9jl0e1ic7',
  },

  // 캔바 (6)
  {
    id: 'canva-9-1',
    group: '캔바',
    timing: '5월',
    title: '9-1반 조별 사진 조편성 보드',
    description: '최대 6조·조장·컨셉·촬영 위치·간단한 구도 그림을 학생들이 미리 작성해 명단 확인과 빠른 촬영을 돕는 Canva 보드',
    url: 'https://canva.link/va2un7jm1caqzc9',
  },
  {
    id: 'canva-9-2',
    group: '캔바',
    timing: '5월',
    title: '9-2반 조별 사진 조편성 보드',
    description: '9-2반 조별 사진 조편성 및 촬영 기획 Canva 보드',
    url: 'https://canva.link/cbs96jxa4zea05v',
  },
  {
    id: 'canva-9-3',
    group: '캔바',
    timing: '5월',
    title: '9-3반 조별 사진 조편성 보드',
    description: '9-3반 조별 사진 조편성 및 촬영 기획 Canva 보드',
    url: 'https://canva.link/k5xn3suy20mxihh',
  },
  {
    id: 'canva-9-4',
    group: '캔바',
    timing: '5월',
    title: '9-4반 조별 사진 조편성 보드',
    description: '9-4반 조별 사진 조편성 및 촬영 기획 Canva 보드',
    url: 'https://canva.link/qmsz3bu82eo4vpt',
  },
  {
    id: 'canva-9-5',
    group: '캔바',
    timing: '5월',
    title: '9-5반 조별 사진 조편성 보드',
    description: '9-5반 조별 사진 조편성 및 촬영 기획 Canva 보드',
    url: 'https://canva.link/aecb838uh0gsw3v',
  },
  {
    id: 'canva-staff',
    group: '캔바',
    timing: '11월',
    title: '교직원 소개 페이지 1차 시안 검수 보드',
    description: '전 부서장·행정팀장이 이름·직책·사진을 실시간 메모로 검수한 보드',
    url: 'https://canva.link/tk7byxwbmdbnf2i',
    caution: '외부 유출 절대 금지 (인쇄 오류 점검 전용)',
  },

  // 학교 공식 (1)
  {
    id: 'school-logo',
    group: '학교 공식',
    timing: '10월',
    title: '호치민시한국국제학교 공식 로고 다운로드',
    description: '앨범 표지·연혁·내지 디자인용 학교 공식 로고 파일 페이지',
    url: 'http://kshcm.net/?menu_no=148',
  },
];

export const TOOL_RECIPES = [
  {
    tool: 'Canva',
    role: '조별 사진 조편성 & 교직원 시안 크로스체크',
    how: '① 5월 촬영 전 반별 Canva 화이트보드에 단체 사진 본인 위치(당일 컴퓨터를 가져가 자기 자리로 바로 정렬)와 조별 컨셉·촬영 위치·간단한 구도 그림을 미리 기입하게 하면, 명단 확인이 쉽고 촬영 당일 매우 빠르게 진행할 수 있습니다 ② 11월 1차 시안 교직원 페이지를 Canva에 올려 전 부서장이 실시간 댓글로 오타·누락을 함께 점검했습니다.',
  },
  {
    tool: 'Padlet',
    role: '학급·행사 활동사진 상시 수합',
    how: '5월~10월 사이 체육대회·체험학습·학급 일상 사진을 반별 칼럼으로 모아두면 10월 편집 마감 때 담임 선생님께 급히 사진을 재촉할 일이 사라집니다.',
  },
  {
    tool: 'Google Forms & Sheets',
    role: '1차 수요조사 실시간 집계 & 최종 명단 취합',
    how: '유·6·9·12학년 설문을 4개로 분리해 응답 시트를 각 학년 담당자와 즉시 공유하면 미응답자 관리와 1차 협의회 통계표 작성이 10분 만에 끝납니다.',
  },
];
