export interface MonthQuickItem {
  id: string;
  label: string;
  monthNum: number; // 0 = 전년 12월, 1~12 = 당해 월
  phaseId: string;
  phaseLabel: string;
  headline: string;
  tasks: string[];
  templateCategory?: string;
  messageFilter?: string;
  highlightTip: string;
}

export interface GoldenRule {
  num: string;
  eyebrow: string;
  title: string;
  summary: string;
  detail: string;
  dark?: boolean;
  linkRoute: string;
}

export const LETTER_FROM_PREDECESSOR = {
  title: '2027학년도 졸업앨범을 맡으실 선생님께.',
  subtitle: '2026학년도 전 과정 외주 제작 · 정시 납품(12/14) 실제 기록',
  paragraphs: [
    '2026학년도는 처음으로 촬영·디자인·인쇄·배송 전 과정을 외주화하고 공개입찰을 거쳐 12월 14일 무사히 납품을 마친 해였습니다. 업무를 처음 마주하셨을 때의 막막함을 조금이나마 덜어 드리고자, 1년간의 실제 일정과 기안·붙임 서식(13세트 · 38개), 쿨메신저 기록(23건), 협업 링크(21종)를 한곳에 정성껏 모았습니다.',
  ],
  guidanceTitle: '2026년의 기록은 참고로, 2027년은 2027년에 맞게 진행하시면 됩니다.',
  guidanceBody:
    '이 사이트에 담긴 모든 내용은 정해진 규칙이 아니라 “2026학년도에는 이렇게 진행되었다”는 하나의 기록입니다. 2027학년도에는 내년의 학사일정과 학교 상황, 그리고 담당 선생님의 방식에 맞게 얼마든지 편하고 유연하게 조정해 진행하시면 됩니다. 다만 예산·입찰·계약·단가·징수·품의 등 금전과 관련된 사항은 해마다 기준이 달라질 수 있으므로, 진행 전 해당 연도 행정실 담당자님께 꼭 확인해 주시기를 부탁드립니다.',
  closing: '2027학년도 졸업앨범 역시 선생님의 손길로 더욱 멋지게 완성되기를 진심으로 응원하겠습니다.',
  signoff: '2026학년도 호치민시한국국제학교 졸업앨범 담당자 올림',
};

export const GOLDEN_RULES: GoldenRule[] = [
  {
    num: '01',
    eyebrow: '2026 일정 경험',
    title: '12학년 5월 초 촬영을 기준으로 역산했습니다.',
    summary: '2026년에는 전년 12월~1월 전교사 출근일 협의와 2월 학운위 통과를 먼저 마쳐 1년 일정이 안정되었습니다.',
    detail: '12학년은 5월 초 이후 AP 시험과 조기 귀국 학생이 발생해 5월 초 촬영이 필요했습니다. 4월 학운위로 밀리지 않도록 2026년에는 1월 협의 → 2월 학운위 → 3월 입찰 의뢰 순서로 진행되었습니다.',
    dark: true,
    linkRoute: '#/roadmap',
  },
  {
    num: '02',
    eyebrow: '입찰·행정실 협업',
    title: '3월 입찰 의뢰 4종과 사전 견적을 함께 준비했습니다.',
    summary: '2026년에는 내부결재문 · 제품사양서 · 계약 특수조건 · 평가 배점표(+ 사전 견적 2곳)로 진행되었습니다.',
    detail: '사전 견적 비교(촬영비 포함 여부, 부가세율 8% vs 10%, 유치원 별도 단가 환산)는 행정실에서 진행했습니다. 입찰·계약·기초금액 기준은 매년 반드시 행정실 담당자에게 사전에 확인하세요.',
    linkRoute: '#/playbook',
  },
  {
    num: '03',
    eyebrow: '돈·징수 필수 확인',
    title: '단가·징수·품의는 매 단계 행정실 담당자와 확인했습니다.',
    summary: '견적서 수량 구간 단가와 실제 계약 단가가 다를 수 있어 11월 초 사전 교차 점검이 꼭 필요했습니다.',
    detail: '부가세 포함 최종 단가, 스쿨뱅킹 출금일, 가상계좌 문구, 교사용 보관용 품의 등 돈과 관련된 모든 절차와 표기는 기안·인쇄 전 반드시 해당 연도 행정실 담당자에게 확인을 받으세요.',
    linkRoute: '#/playbook',
  },
  {
    num: '04',
    eyebrow: '초단기 시안 검수',
    title: '1차 시안 검수는 2~3일 안에 병렬로 진행했습니다.',
    summary: '2026년에는 샘플 수령 전 교직원 Canva 검수와 학생·담임 체크리스트를 미리 준비해 기한을 맞췄습니다.',
    detail: '2026년 1차 시안에서도 전입생 개인사진 누락, 반 전체 명단 인원수 불일치, 직책·과목 표기 오류 같은 사례가 발견되어 부서별·학생별 이중 검수로 바로잡았습니다.',
    linkRoute: '#/playbook',
  },
  {
    num: '05',
    eyebrow: '민원 예방 경험',
    title: '결석·전입·전출생 기준을 사전에 안내했습니다.',
    summary: '2026년에는 1학기 결석생 재촬영 제외, 전입생 교복 단체사진 합성, 전출생 재학생 2권 대리 신청 기준으로 운영되었습니다.',
    detail: '예외 상황은 학기 초와 희망조사 안내문에 미리 안내해 혼선을 줄였습니다. 전출생 대리 납부 등 수납 관련 예외 처리는 해당 연도 행정실 담당자와 먼저 확인하세요.',
    linkRoute: '#/faq',
  },
];

export const MONTH_QUICK_ITEMS: MonthQuickItem[] = [
  {
    id: 'm0',
    label: '전년 12월',
    monthNum: 0,
    phaseId: 'phase-0',
    phaseLabel: 'Phase 0 · 사전 착수',
    headline: '1월 전교사 출근일 사전 협의회 소집 공지',
    tasks: [
      '차기 학년도 졸업앨범 외주 제작 방향 및 12학년 5월 초 촬영 일정 확인',
      '초·중등 교감, 유·6·9·12학년 부장/담당자, 행정실에 1월 출근일 협의회 소집 쿨메신저 발송',
    ],
    templateCategory: '학운위·계획',
    messageFilter: '전교사·부장',
    highlightTip: '아직 전년도 업무가 안 끝난 시기지만, 이때 1월 협의회를 잡아두어야 2월 학운위에 올라갑니다.',
  },
  {
    id: 'm1',
    label: '1월',
    monthNum: 1,
    phaseId: 'phase-0',
    phaseLabel: 'Phase 0 · 사전 착수',
    headline: '전교사 출근일 협의회 개최 및 2월 학운위 준비',
    tasks: [
      '전교사 출근일(1월 초) 협의회 개최 — 전 과정 외주화 및 연간 로드맵 합의',
      '2월 학교운영위원회 안건 상정 기안 작성 및 참석 주체 확정',
    ],
    templateCategory: '학운위·계획',
    messageFilter: '전교사·부장',
    highlightTip: '협의회 전날 안건 안내, 당일 오전 짧은 리마인드를 보내면 참석률이 높습니다.',
  },
  {
    id: 'm2',
    label: '2월',
    monthNum: 2,
    phaseId: 'phase-1',
    phaseLabel: 'Phase 1 · 학운위 심의',
    headline: '학교운영위원회 안건 상정 및 심의 통과',
    tasks: [
      '졸업앨범 제작 전 과정 외주화 운영 계획(안) 학운위 안건 제출',
      '학운위 심의 통과 확인 후 3월 1차 수요조사 구글 설문 4종 준비',
    ],
    templateCategory: '학운위·계획',
    messageFilter: '전교사·부장',
    highlightTip: '2월 학운위를 통과해야 3월 개학 직후 바로 수요조사와 입찰 절차에 착수할 수 있습니다.',
  },
  {
    id: 'm3',
    label: '3월',
    monthNum: 3,
    phaseId: 'phase-2',
    phaseLabel: 'Phase 2 · 계획·수요조사·입찰 의뢰',
    headline: '1년 중 행정 기안이 가장 많이 몰리는 핵심 달',
    tasks: [
      '제작 계획(안) 기안 + 1차 수요조사 가정통신문(유·6·9·12 구글폼 4개) 배부·집계',
      '제작위원회 구성(학부모위원 초·중등 각 1명) 및 1차 협의회 개최·결과보고',
      '학년별 구성안 수합 → 사전 견적 2곳 정밀 비교 → 사양서·특수조건·배점표 공개입찰 의뢰',
    ],
    templateCategory: '입찰·평가',
    messageFilter: '학년담당',
    highlightTip: '2026년에는 유·초·중·고 통합으로 주무부서와 행정실이 일괄 입찰을 진행했습니다. 입찰 방식·예상 단가·기초금액 등 금전 사항은 반드시 행정실 담당자에게 먼저 확인하세요.',
  },
  {
    id: 'm4',
    label: '4월',
    monthNum: 4,
    phaseId: 'phase-3',
    phaseLabel: 'Phase 3 · 업체 선정·촬영 준비',
    headline: '제안설명회·평가위원회 개최 및 촬영 세부계획 기안',
    tasks: [
      '행정실 홈페이지 입찰 공고 확인 및 제안설명회·평가위원회 개최(시나리오·심사표)',
      '최종 선정 업체 안내 + 단체 채팅방 초대 + 학년별 역할 분담 공지',
      '촬영 일정 협의 시트 수합 후 일괄 촬영 계획 내부결재 기안',
    ],
    templateCategory: '입찰·평가',
    messageFilter: '학년담당',
    highlightTip: '2026년에는 12학년 5월 초 촬영을 위해 업체 선정 직후 12학년 날짜부터 확정했습니다. 계약 체결 및 대금 지급 조건은 행정실 계약 담당자와 확인하세요.',
  },
  {
    id: 'm5',
    label: '5월',
    monthNum: 5,
    phaseId: 'phase-4',
    phaseLabel: 'Phase 4 · 1학기 본촬영',
    headline: '12·9·6학년 본촬영 + 교직원 단체·개인 사진 촬영',
    tasks: [
      '9학년 조별 사진 조편성(최대 6조·Canva) 및 촬영 활동지 사전 취합',
      '교직원 단체 사진(교문 오전 8시, 의자 80개·책상 15개) 및 개인 사진(강사 출근일이 겹치는 요일 · 방송실)',
      '12학년(5월 초) → 9학년 → 6학년 순차 본촬영 및 학급 활동사진 Padlet 수합 시작',
    ],
    templateCategory: '촬영·검수',
    messageFilter: '전교사·부장',
    highlightTip: '교직원 단체 사진 날 12학년 촬영이 이어진다면 중등 교직원을 먼저 찍고 초등을 찍는 순서가 효율적입니다.',
  },
  {
    id: 'm6',
    label: '6월',
    monthNum: 6,
    phaseId: 'phase-4',
    phaseLabel: 'Phase 4 · 1학기 촬영 마무리',
    headline: '유치원 촬영 마무리 및 2학기 방송실 사전 예약',
    tasks: [
      '유치원 졸업사진 촬영 마무리 및 1학기 미촬영 교직원 사진 파일 별도 수합',
      '2학기(9월) 전·편입생 추가 촬영용 방송실 사전 예약 및 일정 가안 공유',
    ],
    templateCategory: '촬영·검수',
    messageFilter: '학년담당',
    highlightTip: '2026년에는 1학기 결석생이 2학기 편입생 촬영에 포함되지 않는 기준으로 사전 안내했습니다.',
  },
  {
    id: 'm7',
    label: '7월',
    monthNum: 7,
    phaseId: 'phase-4',
    phaseLabel: '방학 · 중간 정비',
    headline: '1학기 촬영 원본 백업 및 학급 활동사진 정리',
    tasks: [
      '업체로부터 1학기 촬영 원본 사진 수신 및 학년별 폴더 정리·보관',
      'Padlet 등에 모인 1학기 학급·학교 행사 활동사진 중간 점검',
    ],
    templateCategory: '촬영·검수',
    messageFilter: '학년담당',
    highlightTip: '방학 동안 2학기 편집에 필요한 학교 연혁·로고·교가 악보 파일을 미리 챙겨두면 10월이 편합니다.',
  },
  {
    id: 'm8',
    label: '8월',
    monthNum: 8,
    phaseId: 'phase-5',
    phaseLabel: '개학 · 편입생 파악',
    headline: '2학기 개학 후 전·편입생 및 전출생 명단 파악',
    tasks: [
      '개학(8월 중순) 이후 유·초·중·고 2학기 전입생·전출생 명단 취합',
      '9월 추가 촬영 일정(12학년부 단체사진 + 유·6·9 전입생) 업체 및 방송실 확정',
    ],
    templateCategory: '촬영·검수',
    messageFilter: '업체',
    highlightTip: '2026년에는 전입생을 교복(생활복) 개인사진과 반 단체사진 합성까지만 진행하는 기준으로 운영했습니다.',
  },
  {
    id: 'm9',
    label: '9월',
    monthNum: 9,
    phaseId: 'phase-5',
    phaseLabel: 'Phase 5 · 추가 촬영·일정 확정',
    headline: '2학기 추진 일정표 공유 및 편입생 추가 촬영',
    tasks: [
      '2학기 전체 추진 일정표(구글 독스) 공유 — 11월 검수·징수 일정 사전 예고',
      '9월 중순 추가 촬영(오전 12학년부 중정 / 오후 방송실 유·6·9 전입생) 진행',
      '행정실과 계약서 최종 단가(VAT 포함) 1차 확인 및 최종 희망조사 통신문 초안 공유',
    ],
    templateCategory: '가정통신문',
    messageFilter: '학년담당',
    highlightTip: '편입생 촬영 시간의 해당 반 교과 선생님께 미리 쿨메신저로 양해를 구했습니다. 계약서 확정 단가(부가세 포함 여부)도 이때 행정실 담당자에게 미리 확인해 두면 좋습니다.',
  },
  {
    id: 'm10',
    label: '10월',
    monthNum: 10,
    phaseId: 'phase-5',
    phaseLabel: 'Phase 5 · 편집 자료·표지 결정',
    headline: '업체 편집 자료 5종 전달 및 표지 디자인 확정 준비',
    tasks: [
      '필수 자료 5종 전달: 학교 연혁사진, 공식 로고, 교장·교감 인사말씀, 교가 악보, 교직원 명단·사진',
      '교직원 명단 시트 정리 및 누락 교사 프로필 사진 보완 수합',
      '업체 미팅 준비: 실물 레더 스와치로 학교급별 표지 색상·무광·박(금/은) 추천안 마련',
    ],
    templateCategory: '촬영·검수',
    messageFilter: '교장·교감',
    highlightTip: '표지 색상은 다수결 대신 "실물 스와치 확인 → 추천 세트 선제시 → 이의 시 조정"이 가장 빠르고 깔끔합니다.',
  },
  {
    id: 'm11',
    label: '11월',
    monthNum: 11,
    phaseId: 'phase-6',
    phaseLabel: 'Phase 6 · 시안 검수·최종 신청·징수',
    headline: '1년 중 가장 숨 가쁜 검수·수합·스쿨뱅킹의 달',
    tasks: [
      '1차 시안 수령 → 2~3일 내 교직원 Canva 부서별 검수 + 학생·담임 체크리스트 검수',
      '최종 구입 희망조사·개인정보 동의서 기안·배부·회수 → 구글시트 마감 엄수',
      '2차 시안 최종 검수(각 학년 담당 ↔ 업체 직접) + 징수 계획 기안·납부 안내 통신문 발송',
    ],
    templateCategory: '징수·마무리',
    messageFilter: '행정실',
    highlightTip: '2026년에는 전출생 구입 시 재학생 친구가 2권을 신청해 대리 전달하는 방식으로 처리했습니다. 최종 단가·스쿨뱅킹 일정·예외 수납 방식은 반드시 행정실 담당자에게 먼저 확인하세요.',
  },
  {
    id: 'm12',
    label: '12월',
    monthNum: 12,
    phaseId: 'phase-6',
    phaseLabel: 'Phase 6 · 납부·품의·최종 납품 검수',
    headline: '스쿨뱅킹 징수 · 학교보관용 품의 · 최종 납품 및 검수조서',
    tasks: [
      '스쿨뱅킹 1~3차 출금 및 미사용자 가상계좌 납부 확인',
      '교사용·학교 보관용 앨범(징수 제외분) 별도 예산 품의 진행',
      '12월 중순 최종 납품 수령 → 수량·인쇄·파손 검수 사진 촬영 → 최종 검수조서·정산 마무리',
    ],
    templateCategory: '징수·마무리',
    messageFilter: '행정실',
    highlightTip: '2026년에는 정상 납품되어 2차 위원회를 생략했습니다. 학교 보관용 품의·스쿨뱅킹 정산·검수조서 대금 지급 절차는 반드시 행정실 담당자와 확인하며 마무리하세요.',
  },
];
