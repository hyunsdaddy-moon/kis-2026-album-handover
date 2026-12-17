export type TemplateCategory =
  | '전체'
  | '학운위·계획'
  | '가정통신문'
  | '위원회'
  | '입찰·평가'
  | '촬영·검수'
  | '징수·마무리';

export type DocRole = '기안문' | '붙임' | '참고자료' | '품의·서식';

export interface DraftLogRow {
  order: number;
  month: string;
  folder: string;
  title: string;
  attachments: string;
  bundleId: string;
}

export interface OfficialRegisterRow {
  order: number;
  regNo: string;
  date: string;
  department: string;
  folder?: string;
  title: string;
  pages: number;
  bundleId: string;
  setLabel: string;
  note?: string;
}

export interface TemplateFile {
  id: string;
  bundleId: string;
  docRole: DocRole;
  roleLabel: string; // 예: '기안문', '붙임 1', '붙임 2', '참고'
  category: Exclude<TemplateCategory, '전체'>;
  timing: string;
  title: string;
  fileName: string;
  previewImages: string[];
  ext: 'HWP' | 'HWPX' | 'XLSX' | 'PDF';
  editPoints: string;
  description: string;
}

export interface BundleContextSection {
  label: string;
  heading: string;
  points: { lead: string; body: string }[];
}

export interface BundleContextNote {
  eyebrow: string;
  title: string;
  lead: string;
  sections: BundleContextSection[];
  pageGuide?: { page: string; label: string }[];
}

export interface BundleVisualExample {
  eyebrow: string;
  title: string;
  imageSrc: string;
  downloadName: string;
  summary: string;
  bullets: string[];
}

export interface DocumentBundle {
  id: string;
  order: number;
  phaseId: string;
  timing: string;
  category: Exclude<TemplateCategory, '전체'>;
  title: string;
  summary: string;
  contextNote?: BundleContextNote;
  visualExample?: BundleVisualExample;
}

const pages = (stem: string, count: number): string[] =>
  Array.from({ length: count }, (_, i) => `${stem}_p${i + 1}.webp`);

export const DOCUMENT_BUNDLES: DocumentBundle[] = [
  {
    id: 'bundle-00',
    order: 0,
    phaseId: 'phase-0',
    timing: '2026.01.09(금)',
    category: '학운위·계획',
    title: '전교사 출근일 사전 협의회 요점정리',
    summary:
      '전년도 납품 지연과 12학년 5월 초 촬영 데드라인에 대응해, 타 국제학교 시장조사·사전 견적·핵심 안건을 3쪽으로 정리한 첫 협의회 자료입니다.',
    contextNote: {
      eyebrow: '2025.12.23 사전 소집 → 2026.01.09 협의회',
      title: '이 요점정리 문서를 미리 만든 이유',
      lead: '전년도(2025) 업무가 끝나기도 전에 2026년 일을 미리 시작해야 해 부담이 매우 컸고, 첫 회의에서 바로 방향을 확정할 확실한 근거가 필요했습니다.',
      sections: [
        {
          label: '01 · 긴급 소집 배경 (2025.12.23 쿨메신저)',
          heading: '왜 12월부터 서둘러야 했나',
          points: [
            {
              lead: '전년도 납품 지연 사태',
              body: '교내 제작 인력 부재와 공정 분산으로 졸업 후에도 앨범을 받지 못하는 초유의 사태가 발생해, 전 과정 외주화 전환이 절실했습니다.',
            },
            {
              lead: '12학년 5월 초 촬영 데드라인',
              body: '5월 초 이후 조기 귀국 학생이 발생해 반드시 5월 초에 촬영해야 하므로, 2월 학운위 심의와 3월 입찰 완료가 필수였습니다.',
            },
            {
              lead: '큰 부담 속 철저한 사전 준비',
              body: '전년도 일도 다 끝나지 않았는데 다음 학년도 업무를 미리 끌어가야 하는 큰 부담 속에서, 1월 9일 전교사 출근일에 전 부서 합의를 이끌어내기 위해 사전 준비를 서둘렀습니다.',
            },
          ],
        },
        {
          label: '02 · 사전 시장조사 & 실물 앨범 대여',
          heading: '막연함을 깬 현장 준비',
          points: [
            {
              lead: '타 국제학교 직접 조사',
              body: '외주를 제안하면 단가와 디자인을 물을 것이 뻔해, KGS·별학교 행정실 등 인근 국제학교에 직접 전화해 제작 방식과 업체를 알아봤습니다.',
            },
            {
              lead: '주말 실물 샘플 대여 & 3쪽 정리',
              body: '여러 사진관을 직접 찾아가 양해를 구하고 타 학교 완성본 앨범 샘플을 빌려왔으며, 조사 결과와 사전 견적을 3쪽 요점정리로 묶어 1월 9일 회의에 올렸습니다.',
            },
            {
              lead: '사전 조사·입찰 과정 특혜 시비 각별 주의',
              body: '사전 조사와 샘플 대여 과정에서 특정 업체와만 접촉하면 담당자의 특혜 시비에 휘말릴 수 있으므로 매우 조심해야 합니다. 입찰에서 앨범 주무부서 담당자는 제안서 평가에 참여하지 않기 때문에 평가 자체와는 무관하지만, 그래도 "아는 사람을 소개했다"는 헛소문에 휘말릴 수 있으므로 여러 업체를 균형 있게 알아보고 언행과 접촉을 단단히 조심해야 합니다. 실제로 2026년에도 앨범 업무를 맡은 상태인지라, 개인적으로 학교 비자 연장을 위한 증명사진이 필요했을 때조차 계약한 앨범 업체(사진관)에는 절대 가서 사진을 찍지 않았을 정도로 공·사 구분을 철저히 지켰습니다.',
            },
          ],
        },
      ],
      pageGuide: [
        { page: '1쪽', label: '외주화 안건 · 5월 촬영 역산 일정' },
        { page: '2쪽', label: '본교 vs 한국·현지 업체 비교표' },
        { page: '3쪽', label: '1월 8일 사전 참고 견적 (400·500권)' },
      ],
    },
  },
  {
    id: 'bundle-01',
    order: 1,
    phaseId: 'phase-1',
    timing: '2026.01.21 기안 · 02.09 심의',
    category: '학운위·계획',
    title: '학교운영위원회 안건 상정 기안 + 붙임 2종',
    summary: '학운위 상정 내부기안문과 실제 상정한 학운위 안건(PDF 3쪽), 수정용 한글 서식(HWP) 세트입니다.',
  },
  {
    id: 'bundle-02',
    order: 2,
    phaseId: 'phase-2',
    timing: '2026.03.02(월)',
    category: '학운위·계획',
    title: '졸업앨범 제작 계획(안) 기안 + 붙임 계획안',
    summary: '1년 졸업앨범 사업의 공식 근거가 되는 기안문과 붙임 제작 계획안(PDF 4쪽) 세트입니다.',
  },
  {
    id: 'bundle-03',
    order: 3,
    phaseId: 'phase-2',
    timing: '2026.03.02(월)',
    category: '가정통신문',
    title: '1차 구입 희망 조사 가정통신문 기안 + 붙임 4개 학교급 통신문',
    summary: '유치원·6학년·9학년·12학년 1차 수요조사 기안문과 붙임 가정통신문(구글폼 링크/QR 포함) 세트입니다.',
  },
  {
    id: 'bundle-04',
    order: 4,
    phaseId: 'phase-2',
    timing: '2026.03.09 기안 · 03.11 개최',
    category: '위원회',
    title: '제작위원회 1차 협의회 개최 기안 + 등록부 · 수요조사 통계',
    summary: '학부모위원 포함 1차 협의회 개최 기안과 붙임 등록부, 1차 수요조사 통계표(PDF) 세트입니다.',
  },
  {
    id: 'bundle-05',
    order: 5,
    phaseId: 'phase-2',
    timing: '2026.03.13(금)',
    category: '위원회',
    title: '제작위원회 1차 협의 결과 보고 기안 + 협의록',
    summary: '1차 협의회 종료 후 결재 올리는 결과 보고 기안문과 붙임 협의록 세트입니다.',
  },
  {
    id: 'bundle-06',
    order: 6,
    phaseId: 'phase-2',
    timing: '2026.03.17 의뢰 · 03.26 공고',
    category: '입찰·평가',
    title: '공개입찰 의뢰 기안 + 사양서 · 특수조건 · 배점표 · 공고문 · 기초금액 · 사전견적',
    summary: '행정실에 공개입찰을 의뢰할 때 전달한 기안문, 필수 붙임 3종, 행정실 공고문·기초금액·사전견적서 2부까지 모두 모았습니다.',
  },
  {
    id: 'bundle-07',
    order: 7,
    phaseId: 'phase-3',
    timing: '2026.04.07 기안 · 04.10 평가',
    category: '입찰·평가',
    title: '업체 제안 설명회 및 평가위원회 개최 기안 + 등록부 · 시나리오 · 심사표 · 집계표 · 정량평가',
    summary: '2단계 입찰 제안설명회 개최 기안과 현장 진행 시나리오, 정성심사표, 집계표, 정량평가 결과까지 한 세트입니다.',
  },
  {
    id: 'bundle-08',
    order: 8,
    phaseId: 'phase-4',
    timing: '2026.04.22(수) 결재',
    category: '촬영·검수',
    title: '졸업앨범 촬영 계획 및 일정 기안 + 세부 촬영 일정표 · 학생 활동지',
    summary: '유·초·중·고 일괄 촬영 계획 기안문과 붙임 세부 촬영 일정표(11쪽 경량화), 9학년 조별 활동지(대표 16쪽) 세트입니다.',
    visualExample: {
      eyebrow: '깐빈 공원 자유복 그룹 사진 · 야외촬영 당일 예시',
      title: '9-1반부터 5반까지 자유복 야외촬영 버스 진행 안내도',
      imageSrc: './previews/outdoor_bus_shooting_guide.webp',
      downloadName: '야외촬영_버스운영_진행안내_예시.webp',
      summary:
        '깐빈 공원으로 자유복 단체·조별(그룹) 사진을 찍으러 갈 때(5월 12일 · 반당 30분), 행정실 버스를 미리 대절해 냉방 대기와 카톡 콜로 빠르고 질서 있게 진행한 실제 안내 이미지입니다.',
      bullets: [
        '행정실 사전 버스 대절 필수: 버스가 없으면 호치민 폭염 때문에 야외 촬영 자체가 불가능',
        '자유복 단체사진 → 1~6조 순차 촬영: 처음에 1~6조가 함께 이동해 반 단체사진을 찍고, 1조부터 순서대로 조별 사진 촬영',
        '끝난 조부터 버스 복귀·냉방 대기: 촬영을 마친 조는 시원한 버스로 돌아가 대기하고, 남은 조만 계속 이동하며 촬영 진행',
        '버스 탑승 담당자의 카톡 실시간 콜: 담당자 1명이 버스에서 진행 상황을 체크해 담임 선생님들께 카톡으로 다음 반 교문(정문) 앞 대기를 안내 → 버스 도착 즉시 탑승·이동',
      ],
    },
  },
  {
    id: 'bundle-09',
    order: 9,
    phaseId: 'phase-6',
    timing: '2026.11.13 기안 · 11.19 배부',
    category: '가정통신문',
    title: '최종 구입 희망 조사 계획 기안 + 개인정보 동의·최종조사 가정통신문',
    summary: '11월 최종 구입 확정 및 개인정보 수집·이용 동의서 발송을 위한 기안문과 붙임 가정통신문(유·초·중등) 세트입니다.',
  },
  {
    id: 'bundle-10',
    order: 10,
    phaseId: 'phase-6',
    timing: '2026.11.30(월) 기안 · 12.01~09 납부',
    category: '징수·마무리',
    title: '졸업앨범 구입 징수 계획 기안 + 납부 안내 통신문 · 징수 대상 명단',
    summary: '스쿨뱅킹 출금과 가상계좌 납부를 진행하는 징수 계획 기안문과 붙임 2종(납부 통신문·징수 명단 빈 양식) 세트입니다.',
  },
  {
    id: 'bundle-11',
    order: 11,
    phaseId: 'phase-6',
    timing: '2026.12월 초',
    category: '징수·마무리',
    title: '교원 및 학교 보관용 졸업앨범 품의서',
    summary: '학생 징수 대상 외 교사용·학교 보관용(46권)을 학교운영비로 별도 집행하는 물품 매입 품의서입니다.',
  },
  {
    id: 'bundle-12',
    order: 12,
    phaseId: 'phase-6',
    timing: '2026.12.14(월) 납품·검수',
    category: '징수·마무리',
    title: '최종 물품 검수조서 + 앨범 검수 사진',
    summary: '12월 14일 최종 납품 확인용 검수조서와 실제 앨범 실물 검수 사진 대지(PDF) 세트입니다.',
  },
];

export const OFFICIAL_DRAFT_REGISTER: OfficialRegisterRow[] = [
  {
    order: 1,
    regNo: 'KISHCMC-중등-2025-488',
    date: '2026.01.21.',
    department: '중등9학년부',
    folder: '일과운영관리',
    title: '2026학년도 졸업앨범 제작 계획(안)',
    pages: 5,
    bundleId: 'bundle-01',
    setLabel: 'SET 01',
    note: '2026년 학기 전 1월 21일 기안분 → 학기 개시 후 등록대장 담당자가 3월 2일로 옮겨 정리함',
  },
  {
    order: 2,
    regNo: 'KISHCMC-중등-2026-9',
    date: '2026.03.02.',
    department: '중등9학년부',
    folder: '일과운영관리',
    title: '2026학년도 졸업앨범 제작 계획(안)',
    pages: 5,
    bundleId: 'bundle-02',
    setLabel: 'SET 02',
  },
  {
    order: 3,
    regNo: 'KISHCMC-중등-2026-10',
    date: '2026.03.02.',
    department: '중등9학년부',
    folder: '일과운영관리',
    title: '2026학년도 졸업앨범 구입 1차 구입 희망 조사 가정통신문 발송',
    pages: 5,
    bundleId: 'bundle-03',
    setLabel: 'SET 03',
  },
  {
    order: 4,
    regNo: 'KISHCMC-중등-2026-29',
    date: '2026.03.09.',
    department: '중등9학년부',
    folder: '일과운영관리',
    title: '2026학년도 졸업앨범제작위원회 1차 협의회 개최',
    pages: 7,
    bundleId: 'bundle-04',
    setLabel: 'SET 04',
  },
  {
    order: 5,
    regNo: 'KISHCMC-중등-2026-50',
    date: '2026.03.13.',
    department: '중등9학년부',
    folder: '일과운영관리',
    title: '2026학년도 졸업앨범제작위원회 1차 협의 결과 보고',
    pages: 5,
    bundleId: 'bundle-05',
    setLabel: 'SET 05',
  },
  {
    order: 6,
    regNo: 'KISHCMC-중등-2026-65',
    date: '2026.03.17.',
    department: '중등9학년부',
    folder: '일과운영관리',
    title: '2026학년도 졸업앨범 외주제작 업체 선정을 위한 공개입찰 추진',
    pages: 17,
    bundleId: 'bundle-06',
    setLabel: 'SET 06',
  },
  {
    order: 7,
    regNo: 'KISHCMC-중등-2026-122',
    date: '2026.04.07.',
    department: '중등9학년부',
    folder: '일과운영관리',
    title: '2026학년도 졸업앨범 제작 업체 제안 설명회 및 평가 위원회 개최 계획',
    pages: 2,
    bundleId: 'bundle-07',
    setLabel: 'SET 07',
  },
  {
    order: 8,
    regNo: 'KISHCMC-중등-2026-152',
    date: '2026.04.22.',
    department: '중등9학년부',
    folder: '일과운영관리',
    title: '2026학년도 유치원, 6학년, 9학년, 12학년 졸업앨범 촬영 계획 및 일정',
    pages: 22,
    bundleId: 'bundle-08',
    setLabel: 'SET 08',
  },
  {
    order: 9,
    regNo: 'KISHCMC-중등-2026-453',
    date: '2026.11.13.',
    department: '중등9학년부',
    folder: '일과운영관리',
    title: '2026학년도 졸업앨범 최종 구입 희망 조사 계획',
    pages: 4,
    bundleId: 'bundle-09',
    setLabel: 'SET 09',
  },
  {
    order: 10,
    regNo: 'KISHCMC-중등-2026-486',
    date: '2026.11.30.',
    department: '중등9학년부',
    folder: '일과운영관리',
    title: '2026학년도 졸업앨범 구입 징수 계획',
    pages: 17,
    bundleId: 'bundle-10',
    setLabel: 'SET 10',
  },
];

export const OFFICIAL_NEWSLETTER_REGISTER: OfficialRegisterRow[] = [
  {
    order: 1,
    regNo: '중등-2026-8',
    date: '2026.03.03.',
    department: '중등9학년부',
    title: '2026학년도 졸업앨범 구입 1차 희망 조사 가정통신문',
    pages: 4,
    bundleId: 'bundle-03',
    setLabel: 'SET 03',
  },
  {
    order: 2,
    regNo: '중등-2026-153',
    date: '2026.11.16.',
    department: '중등9학년부',
    title: '2026학년도 졸업앨범 개인정보 수집·이용 동의 여부 및 최종 구입 희망 조사',
    pages: 1,
    bundleId: 'bundle-09',
    setLabel: 'SET 09',
  },
  {
    order: 3,
    regNo: '중등-2026-159',
    date: '2026.11.30.',
    department: '중등9학년부',
    title: '2026학년도 졸업앨범 구입 비용 납부 안내',
    pages: 1,
    bundleId: 'bundle-10',
    setLabel: 'SET 10',
  },
];

export const DRAFT_CHRONOLOGY: DraftLogRow[] = [
  { order: 1, month: '1월 말', folder: '일과운영관리', title: '졸업앨범 제작 추진계획(안) 학교운영위원회 안건 상정', attachments: '학운위 안건(PDF 3쪽), 안건 서식(HWP)', bundleId: 'bundle-01' },
  { order: 2, month: '3월 초', folder: '일과운영관리', title: '졸업앨범 제작 계획(안)', attachments: '졸업앨범 제작 계획(안) PDF 4쪽', bundleId: 'bundle-02' },
  { order: 3, month: '3월 초', folder: '일과운영관리', title: '졸업앨범 구입 1차 희망 조사 가정통신문 발송', attachments: '유·초·중·고 1차 수요조사 가정통신문(HWP)', bundleId: 'bundle-03' },
  { order: 4, month: '3월 중', folder: '일과운영관리', title: '졸업앨범제작위원회 1차 협의회 개최', attachments: '협의회 등록부(HWP), 1차 수요조사 통계(PDF)', bundleId: 'bundle-04' },
  { order: 5, month: '3월 중', folder: '일과운영관리', title: '졸업앨범제작위원회 1차 협의 결과 보고', attachments: '1차 협의록(HWP)', bundleId: 'bundle-05' },
  { order: 6, month: '3월 중', folder: '일과운영관리', title: '졸업앨범 외주제작 업체 선정을 위한 공개입찰 추진(의뢰)', attachments: '제품사양서, 계약 특수조건, 배점 기준, 공고문, 기초금액, 사전 견적서 2부', bundleId: 'bundle-06' },
  { order: 7, month: '4월 초', folder: '일과운영관리', title: '졸업앨범 제작 업체 제안 설명회 및 평가 위원회 개최 계획', attachments: '등록부, 시나리오, 정성심사표, 집계표, 정량평가 결과', bundleId: 'bundle-07' },
  { order: 8, month: '4월 말', folder: '일과운영관리', title: '유치원, 6학년, 9학년, 12학년 졸업앨범 촬영 계획 및 일정', attachments: '촬영 계획 및 일정 첨부(PDF), 학생 활동지(PDF)', bundleId: 'bundle-08' },
  { order: 9, month: '11월 중', folder: '일과운영관리', title: '졸업앨범 개인정보 수집·이용 동의 및 최종 구입 희망 조사 계획', attachments: '유·초·중등 최종 구입 희망조사 가정통신문(HWPX)', bundleId: 'bundle-09' },
  { order: 10, month: '11월 말', folder: '일과운영관리', title: '졸업앨범 구입 징수 계획', attachments: '납부 안내 가정통신문(HWP), 징수 대상 명단(XLSX)', bundleId: 'bundle-10' },
  { order: 11, month: '12월 초', folder: '학교운영비', title: '교원 및 학교 보관용 졸업앨범 구입 품의', attachments: '물품 매입 품의 및 요구서(XLSX)', bundleId: 'bundle-11' },
  { order: 12, month: '12월 중', folder: '일과운영관리', title: '졸업앨범 최종 물품 검수조서 및 마무리', attachments: '물품 검수조서(HWP), 앨범 검수 사진(PDF)', bundleId: 'bundle-12' },
];

export const TEMPLATE_FILES: TemplateFile[] = [
  // Bundle 00: Phase 0
  {
    id: 'tpl-00',
    bundleId: 'bundle-00',
    docRole: '참고자료',
    roleLabel: '협의 자료 (3쪽)',
    category: '학운위·계획',
    timing: '2026.01.09(금)',
    title: '1월 사전 협의회 요점정리 (전 과정 외주화·일정 안건)',
    fileName: '00_사전협의회_요점정리.pdf',
    previewImages: pages('00_사전협의회_요점정리', 3),
    ext: 'PDF',
    editPoints: '12학년 5월 초 촬영 데드라인 및 외주화 근거 참고용',
    description: '1월 9일 전교사 출근일 사전 협의회에서 사용한 3쪽짜리 핵심 요점정리 및 시장 조사 자료입니다.',
  },

  // Bundle 01: 학운위안건
  {
    id: 'tpl-01',
    bundleId: 'bundle-01',
    docRole: '기안문',
    roleLabel: '기안문',
    category: '학운위·계획',
    timing: '2026.01.21 기안 · 02.09 심의',
    title: '학교운영위원회 안건 상정 내부기안',
    fileName: '01_학운위_내부기안_양식.hwp',
    previewImages: pages('01_학운위_내부기안_양식', 1),
    ext: 'HWP',
    editPoints: '학년도 · 시행일자 · 결재선([담당자]/[부장]/[교장]) 수정',
    description: '졸업앨범 제작 추진계획(안)을 2월 학운위에 안건으로 상정하기 위한 겉기안문입니다.',
  },
  {
    id: 'tpl-01-1',
    bundleId: 'bundle-01',
    docRole: '붙임',
    roleLabel: '붙임 1 (PDF 3쪽)',
    category: '학운위·계획',
    timing: '2월',
    title: '[붙임] 학교운영위원회 상정 안건 최종본',
    fileName: '01_1_학운위안건_첨부.pdf',
    previewImages: pages('01_1_학운위안건_첨부', 3),
    ext: 'PDF',
    editPoints: '실제 학운위 상정용 완성 레이아웃 3쪽 전체 참고',
    description: '01 내부기안에 실제 첨부되었던 2026학년도 학운위 안건(전 과정 외주화 계획안) 3쪽 PDF입니다.',
  },
  {
    id: 'tpl-02',
    bundleId: 'bundle-01',
    docRole: '붙임',
    roleLabel: '붙임 2 (한글 서식)',
    category: '학운위·계획',
    timing: '2월',
    title: '[붙임] 학교운영위원회 상정 안건 편집용 서식',
    fileName: '02_학운위_안건_서식.hwp',
    previewImages: pages('02_학운위_안건_서식', 1),
    ext: 'HWP',
    editPoints: '제안일시 · 소관 부서 · 예상 단가·일정표 수정',
    description: '내년 학운위 안건을 직접 수정·작성할 수 있는 한글(HWP) 서식 파일입니다.',
  },

  // Bundle 02: 제작 계획안
  {
    id: 'tpl-03',
    bundleId: 'bundle-02',
    docRole: '기안문',
    roleLabel: '기안문',
    category: '학운위·계획',
    timing: '2026.03.02(월)',
    title: '졸업앨범 제작 계획(안) 기안',
    fileName: '03_졸업앨범_제작계획안_양식.hwp',
    previewImages: pages('03_졸업앨범_제작계획안_양식', 1),
    ext: 'HWP',
    editPoints: '선행 학운위 기안번호 · 학년도 · 결재선 수정',
    description: '1년 졸업앨범 사업의 기본 근거가 되는 제작 계획(안) 기안문입니다.',
  },
  {
    id: 'tpl-03-1',
    bundleId: 'bundle-02',
    docRole: '붙임',
    roleLabel: '붙임 1 (PDF 4쪽)',
    category: '학운위·계획',
    timing: '2026.03.02(월)',
    title: '[붙임] 2026학년도 졸업앨범 제작 계획(안) 본문',
    fileName: '03_1_졸업앨범_제작계획안_첨부.pdf',
    previewImages: pages('03_1_졸업앨범_제작계획안_첨부', 4),
    ext: 'PDF',
    editPoints: '목적 · 추진방침 · 연간 일정 · 위원회 구성 4쪽 전체 참고',
    description: '제작 계획 기안문에 붙임으로 들어간 4쪽짜리 상세 계획안 원문입니다.',
  },

  // Bundle 03: 1차 수요조사 가정통신문
  {
    id: 'tpl-04-0',
    bundleId: 'bundle-03',
    docRole: '기안문',
    roleLabel: '기안문',
    category: '가정통신문',
    timing: '2026.03.02(월)',
    title: '1차 구입 희망 조사 가정통신문 발송 기안',
    fileName: '04_0_1차_수요조사_가정통신문_기안.hwp',
    previewImages: pages('04_0_1차_수요조사_가정통신문_기안', 1),
    ext: 'HWP',
    editPoints: '학년도 · 조사 기간 · 선행 기안번호 수정',
    description: '유·초·중·고 1차 구입 희망 조사 가정통신문 발송을 결재받는 기안문입니다.',
  },
  {
    id: 'tpl-04',
    bundleId: 'bundle-03',
    docRole: '붙임',
    roleLabel: '붙임 1 (유·초·중·고)',
    category: '가정통신문',
    timing: '2026.03.02(월)',
    title: '[붙임] 1차 구입 희망 조사 가정통신문 (유·초·중·고 4종)',
    fileName: '04_1차_수요조사_가정통신문_양식.hwp',
    previewImages: pages('04_1차_수요조사_가정통신문_양식', 5),
    ext: 'HWP',
    editPoints: '등록대장 번호 · 마감일 · 학년별 새 구글폼 링크/QR 교체',
    description: '유치원(액자/사진형), 초등(6), 중등(9), 고등(12) 4개 학교급 1차 수요조사 통신문입니다.',
  },

  // Bundle 04: 1차 협의회 개최
  {
    id: 'tpl-05',
    bundleId: 'bundle-04',
    docRole: '기안문',
    roleLabel: '기안문',
    category: '위원회',
    timing: '2026.03.09 기안 · 03.11 개최',
    title: '졸업앨범제작위원회 1차 협의회 개최 기안',
    fileName: '05_1차협의회_개최_기안_양식.hwp',
    previewImages: pages('05_1차협의회_개최_기안_양식', 1),
    ext: 'HWP',
    editPoints: '회의 일시 · 장소 · 위원 명단(학부모 대표 포함) 수정',
    description: '학부모 대표를 포함한 제작위원회 1차 협의회 개최 기안문입니다.',
  },
  {
    id: 'tpl-06',
    bundleId: 'bundle-04',
    docRole: '붙임',
    roleLabel: '붙임 1 (등록부)',
    category: '위원회',
    timing: '2026.03.09 기안 · 03.11 개최',
    title: '[붙임] 졸업앨범제작위원회 1차 협의회 등록부',
    fileName: '06_제작위원회_등록부_양식.hwp',
    previewImages: pages('06_제작위원회_등록부_양식', 1),
    ext: 'HWP',
    editPoints: '위원 직책·성명 칸에 올해 위원 명단 기입 후 당일 서명',
    description: '회의 당일 참석 위원 서명을 받는 공식 등록부 양식입니다.',
  },
  {
    id: 'tpl-05-1',
    bundleId: 'bundle-04',
    docRole: '붙임',
    roleLabel: '붙임 2 (통계표)',
    category: '위원회',
    timing: '2026.03.09 기안 · 03.11 개최',
    title: '[붙임] 2026학년도 1차 수요조사 통계',
    fileName: '05_1_1차_수요조사_통계.pdf',
    previewImages: pages('05_1_1차_수요조사_통계', 1),
    ext: 'PDF',
    editPoints: '학년별 응답률·구입 희망 비율 통계 양식 참고',
    description: '1차 협의회 회의 자료로 공유한 유·초·중·고 1차 수요조사 집계 통계표입니다.',
  },

  // Bundle 05: 1차 협의 결과 보고
  {
    id: 'tpl-07-0',
    bundleId: 'bundle-05',
    docRole: '기안문',
    roleLabel: '기안문',
    category: '위원회',
    timing: '2026.03.13(금)',
    title: '졸업앨범제작위원회 1차 협의 결과 보고 기안',
    fileName: '07_0_1차협의회_결과보고_기안.hwp',
    previewImages: pages('07_0_1차협의회_결과보고_기안', 1),
    ext: 'HWP',
    editPoints: '회의 일시 · 협의 결과 요약 · 선행 개최 기안번호 수정',
    description: '1차 협의회 결과를 학교장에게 보고하고 다음 단계(입찰) 근거로 남기는 기안문입니다.',
  },
  {
    id: 'tpl-07',
    bundleId: 'bundle-05',
    docRole: '붙임',
    roleLabel: '붙임 1 (협의록)',
    category: '위원회',
    timing: '2026.03.13(금)',
    title: '[붙임] 졸업앨범제작위원회 1차 협의록',
    fileName: '07_1차협의회_협의록_양식.hwp',
    previewImages: pages('07_1차협의회_협의록_양식', 4),
    ext: 'HWP',
    editPoints: '회의 일시 · 참석자 · 주요 협의 내용 및 의결 결과 기입',
    description: '결과 보고 기안문에 첨부하는 공식 회의록 서식입니다.',
  },

  // Bundle 06: 공개입찰
  {
    id: 'tpl-08',
    bundleId: 'bundle-06',
    docRole: '기안문',
    roleLabel: '기안문',
    category: '입찰·평가',
    timing: '2026.03.17(화)',
    title: '공개입찰 추진(의뢰) 기안문',
    fileName: '08_공개입찰_의뢰_기안문_양식.hwp',
    previewImages: pages('08_공개입찰_의뢰_기안문_양식', 1),
    ext: 'HWP',
    editPoints: '예상 부수 · 추정 예산 · 납품 기한 · 선행 기안번호 수정',
    description: '행정실에 졸업앨범 외주제작 업체 선정을 위한 공개입찰을 의뢰하는 기안문입니다.',
  },
  {
    id: 'tpl-09',
    bundleId: 'bundle-06',
    docRole: '붙임',
    roleLabel: '붙임 1 (사양서)',
    category: '입찰·평가',
    timing: '2026.03.17(화)',
    title: '[붙임] 졸업앨범 제품사양서',
    fileName: '09_졸업앨범_제품사양서_양식.hwp',
    previewImages: pages('09_졸업앨범_제품사양서_양식', 2),
    ext: 'HWP',
    editPoints: '학년별 예상 부수 · 면수(+/- 변동 범위) · 표지/제본 사양 확인',
    description: 'A4 규격, 레더 커버, 불박(금/은박), 양장 제본, 150g 수입지 등 입찰 기준 제품사양서입니다.',
  },
  {
    id: 'tpl-10',
    bundleId: 'bundle-06',
    docRole: '붙임',
    roleLabel: '붙임 2 (특수조건)',
    category: '입찰·평가',
    timing: '2026.03.17(화)',
    title: '[붙임] 졸업앨범 계약 특수조건',
    fileName: '10_계약_특수조건_양식.hwp',
    previewImages: pages('10_계약_특수조건_양식', 13),
    ext: 'HWP',
    editPoints: '최종 납품일 · 샘플 검수 기간(2~3일) · 지체상금 조항 확인',
    description: '납품 지연 시 지체상금 전액 공급자 부담 및 개인정보·초상권 보호 의무가 담긴 특수조건입니다.',
  },
  {
    id: 'tpl-11',
    bundleId: 'bundle-06',
    docRole: '붙임',
    roleLabel: '붙임 3 (배점표)',
    category: '입찰·평가',
    timing: '2026.03.17(화)',
    title: '[붙임] 제안서 평가요소 및 배점 기준',
    fileName: '11_제안서_평가배점기준_양식.hwp',
    previewImages: pages('11_제안서_평가배점기준_양식', 1),
    ext: 'HWP',
    editPoints: '정량평가(30) · 정성평가(70) 배점 항목 확인',
    description: '2단계 입찰에서 업체 제안서를 공정하게 평가하기 위한 공식 배점 기준표입니다.',
  },
  {
    id: 'tpl-11-1',
    bundleId: 'bundle-06',
    docRole: '참고자료',
    roleLabel: '참고 4 (공고문)',
    category: '입찰·평가',
    timing: '2026.03.26 공고',
    title: '[행정실 참고] 입찰 공고문 및 부속서류',
    fileName: '11_1_입찰공고문_및_부속서류.hwp',
    previewImages: pages('11_1_입찰공고문_및_부속서류', 23),
    ext: 'HWP',
    editPoints: '행정실에서 학교 홈페이지에 공고한 2단계 입찰 공고문 전체 참고',
    description: '행정실과 협업해 학교 홈페이지에 게시한 입찰 공고문 및 부속서류 전체 양식입니다.',
  },
  {
    id: 'tpl-22',
    bundleId: 'bundle-06',
    docRole: '참고자료',
    roleLabel: '참고 5 (기초금액)',
    category: '입찰·평가',
    timing: '2026.03.26 공고',
    title: '[행정실 참고] 입찰 기초금액 산출표 (A/B 업체 평균)',
    fileName: '22_입찰_기초금액_산출표_양식.xlsx',
    previewImages: pages('22_입찰_기초금액_산출표_양식', 1),
    ext: 'XLSX',
    editPoints: '학년별 예상 부수 · A/B 사전 견적 단가 입력 시 평균 기초금액 자동 산출',
    description: '행정실 입찰 기초금액 산출 시 사용하는 수식 내장 엑셀 파일입니다.',
  },
  {
    id: 'tpl-08-1',
    bundleId: 'bundle-06',
    docRole: '참고자료',
    roleLabel: '참고 6 (사전견적 A)',
    category: '입찰·평가',
    timing: '2026.03월 중',
    title: '[사전 견적 참고] 후보 업체 A 견적서 (촬영비 포함형)',
    fileName: '08_1_사전견적서_A업체.pdf',
    previewImages: pages('08_1_사전견적서_A업체', 1),
    ext: 'PDF',
    editPoints: '수량 구간별 단가·촬영비 포함·VAT 8% 별도 구조 참고',
    description: '입찰 전 기초금액 산출을 위해 사전 수령한 첫 번째 업체 견적서 예시입니다.',
  },
  {
    id: 'tpl-08-2',
    bundleId: 'bundle-06',
    docRole: '참고자료',
    roleLabel: '참고 7 (사전견적 B)',
    category: '입찰·평가',
    timing: '2026.03월 중',
    title: '[사전 견적 참고] 후보 업체 B 견적서 (촬영비 별도형)',
    fileName: '08_2_사전견적서_B업체.pdf',
    previewImages: pages('08_2_사전견적서_B업체', 1),
    ext: 'PDF',
    editPoints: '권당 단가 + 별도 촬영비 + VAT 10% 비교 구조 참고',
    description: '입찰 전 기초금액 산출을 위해 사전 수령한 두 번째 업체 견적서 예시입니다.',
  },

  // Bundle 07: 제안 설명회 및 평가위원회
  {
    id: 'tpl-12-0',
    bundleId: 'bundle-07',
    docRole: '기안문',
    roleLabel: '기안문',
    category: '입찰·평가',
    timing: '2026.04.07 기안 · 04.10 평가',
    title: '제안 설명회 및 평가위원회 개최 계획 기안문',
    fileName: '12_0_제안설명회_평가위원회_개최_기안.hwp',
    previewImages: pages('12_0_제안설명회_평가위원회_개최_기안', 2),
    ext: 'HWP',
    editPoints: '평가회 일시 · 장소 · 평가위원 구성 수정',
    description: '입찰 참여 업체의 제안 설명회 및 평가위원회 개최를 결재받는 기안문입니다.',
  },
  {
    id: 'tpl-12-1',
    bundleId: 'bundle-07',
    docRole: '붙임',
    roleLabel: '붙임 1 (등록부)',
    category: '입찰·평가',
    timing: '2026.04.07 기안 · 04.10 평가',
    title: '[붙임] 업체 선정 평가위원회 등록부',
    fileName: '12_1_평가위원회_등록부_양식.hwp',
    previewImages: pages('12_1_평가위원회_등록부_양식', 1),
    ext: 'HWP',
    editPoints: '평가위원 명단 기입 후 당일 서명 수령',
    description: '제안서 평가 당일 평가위원 참석 서명을 받는 공식 등록부입니다.',
  },
  {
    id: 'tpl-12',
    bundleId: 'bundle-07',
    docRole: '붙임',
    roleLabel: '붙임 2 (시나리오)',
    category: '입찰·평가',
    timing: '2026.04.07 기안 · 04.10 평가',
    title: '[붙임] 제안서 평가회의 진행 시나리오',
    fileName: '12_제안서평가_시나리오_양식.hwp',
    previewImages: pages('12_제안서평가_시나리오_양식', 6),
    ext: 'HWP',
    editPoints: '진행 일시 · 참여 업체 수 · 발표/질의응답 시간 확인',
    description: '제안설명회 당일 사회자가 그대로 읽으며 매끄럽게 진행할 수 있는 대본 시나리오입니다.',
  },
  {
    id: 'tpl-13',
    bundleId: 'bundle-07',
    docRole: '붙임',
    roleLabel: '붙임 3 (심사표)',
    category: '입찰·평가',
    timing: '2026.04.07 기안 · 04.10 평가',
    title: '[붙임] 정성평가 업체별 심사표',
    fileName: '13_제안서평가_심사표_양식.hwp',
    previewImages: pages('13_제안서평가_심사표_양식', 4),
    ext: 'HWP',
    editPoints: '평가위원 배부용 — 참여 업체 수에 맞춰 인쇄',
    description: '평가위원들이 각 업체의 디자인·편집 역량·사후관리를 채점하는 심사표입니다.',
  },
  {
    id: 'tpl-13-1',
    bundleId: 'bundle-07',
    docRole: '붙임',
    roleLabel: '붙임 4 (집계표)',
    category: '입찰·평가',
    timing: '2026.04.07 기안 · 04.10 평가',
    title: '[붙임] 평가위원별 평점 집계표',
    fileName: '13_1_제안서평가_집계표_양식.hwp',
    previewImages: pages('13_1_제안서평가_집계표_양식', 3),
    ext: 'HWP',
    editPoints: '최고·최저점 제외 등 집계 기준에 따라 점수 합산',
    description: '정성평가 심사표를 모아 최종 점수를 산출하는 집계표 양식입니다.',
  },
  {
    id: 'tpl-13-2',
    bundleId: 'bundle-07',
    docRole: '참고자료',
    roleLabel: '참고 5 (정량평가)',
    category: '입찰·평가',
    timing: '2026.04.07 기안 · 04.10 평가',
    title: '[행정실 참고] 입찰 업체 정량평가 결과',
    fileName: '13_2_정량평가_결과.pdf',
    previewImages: pages('13_2_정량평가_결과', 1),
    ext: 'PDF',
    editPoints: '행정실 사전 정량평가 결과 문서 형식 참고',
    description: '행정실에서 수행실적·신용도 등을 사전 평가해 공유해 주는 정량평가 결과표 예시입니다.',
  },

  // Bundle 08: 촬영 계획 및 일정
  {
    id: 'tpl-14',
    bundleId: 'bundle-08',
    docRole: '기안문',
    roleLabel: '기안문',
    category: '촬영·검수',
    timing: '2026.04.22(수) 결재',
    title: '졸업앨범 촬영 계획 및 일정 내부결재 기안',
    fileName: '14_촬영계획_및_일정_기안_양식.hwp',
    previewImages: pages('14_촬영계획_및_일정_기안_양식', 3),
    ext: 'HWP',
    editPoints: '학년별 촬영 일시 · 장소 · 의상 · 준비사항 수정',
    description: '유치원·6·9·12학년 및 교직원 촬영 일정을 한 번에 일괄 결재받는 기안문입니다.',
  },
  {
    id: 'tpl-14-1',
    bundleId: 'bundle-08',
    docRole: '붙임',
    roleLabel: '붙임 1 (세부일정표)',
    category: '촬영·검수',
    timing: '2026.04.22(수) 결재',
    title: '[붙임] 학년별 촬영 계획 및 세부 일정 첨부 (경량화 PDF)',
    fileName: '14_1_촬영계획_및_일정_첨부.pdf',
    previewImages: pages('14_1_촬영계획_및_일정_첨부', 11),
    ext: 'PDF',
    editPoints: '유치원·6·9·12학년·교직원 시간표/동선/준비물 전체 참고 (원본 94MB → 경량화)',
    description: '01 촬영 기안에 붙임으로 들어간 11쪽짜리 유·초·중·고·교직원 세부 촬영 계획표입니다.',
  },
  {
    id: 'tpl-14-2',
    bundleId: 'bundle-08',
    docRole: '붙임',
    roleLabel: '붙임 2 (학생 활동지)',
    category: '촬영·검수',
    timing: '5월 초',
    title: '[붙임] 9학년 졸업앨범 조별 촬영 기획 활동지 (대표 16쪽)',
    fileName: '14_2_학생_조별촬영_활동지.pdf',
    previewImages: pages('14_2_학생_조별촬영_활동지', 16),
    ext: 'PDF',
    editPoints: '학생 조편성·콘셉트·포즈 기획 활동지 예시 (원본 80쪽 중 대표 16쪽 경량화)',
    description: '학생들이 촬영 전 조별 콘셉트와 포즈를 직접 기획하는 활동지 양식입니다.',
  },

  // Bundle 09: 최종 구입 희망 조사
  {
    id: 'tpl-15-0',
    bundleId: 'bundle-09',
    docRole: '기안문',
    roleLabel: '기안문',
    category: '가정통신문',
    timing: '2026.11.13 기안 · 11.19 배부',
    title: '최종 구입 희망 조사 계획 기안',
    fileName: '15_0_최종구입희망조사_계획_기안.hwpx',
    previewImages: pages('15_0_최종구입희망조사_계획_기안', 1),
    ext: 'HWPX',
    editPoints: '확정 단가(행정실 교차확인) · 배부/조사 기간 수정',
    description: '개인정보 수집·이용 동의 및 최종 구입 희망 조사 가정통신문 발송을 결재받는 기안문입니다.',
  },
  {
    id: 'tpl-15',
    bundleId: 'bundle-09',
    docRole: '붙임',
    roleLabel: '붙임 1 (가정통신문)',
    category: '가정통신문',
    timing: '2026.11.13 기안 · 11.19 배부',
    title: '[붙임] 개인정보 동의 및 최종 구입 희망조사 가정통신문 (유·초·중등)',
    fileName: '15_최종구입희망조사_동의서_양식.hwpx',
    previewImages: pages('15_최종구입희망조사_동의서_양식', 3),
    ext: 'HWPX',
    editPoints: '확정 단가 · 제출 기한 · 학교급별 등록대장 번호 수정',
    description: '개인정보 수집·이용·제3자 제공 동의 절취선과 최종 구입 희망 여부가 결합된 통신문입니다.',
  },

  // Bundle 10: 구입 징수 계획
  {
    id: 'tpl-16',
    bundleId: 'bundle-10',
    docRole: '기안문',
    roleLabel: '기안문',
    category: '징수·마무리',
    timing: '2026.11.30(월) 기안 · 12.01~09 납부',
    title: '졸업앨범 구입 징수 계획 기안',
    fileName: '16_구입징수계획_기안_양식.hwp',
    previewImages: pages('16_구입징수계획_기안_양식', 1),
    ext: 'HWP',
    editPoints: '학년별 징수 인원/주문 부수 · 확정 단가 · 납부 기간 수정',
    description: '최종 구입자 명단 확정 후 스쿨뱅킹 징수를 승인받는 2단계 핵심 기안문입니다.',
  },
  {
    id: 'tpl-17',
    bundleId: 'bundle-10',
    docRole: '붙임',
    roleLabel: '붙임 1 (납부 통신문)',
    category: '징수·마무리',
    timing: '2026.11.30(월) 기안 · 12.01~09 납부',
    title: '[붙임] 졸업앨범 구입 비용 납부 안내 가정통신문',
    fileName: '17_납부안내_가정통신문_양식.hwp',
    previewImages: pages('17_납부안내_가정통신문_양식', 1),
    ext: 'HWP',
    editPoints: '납부 기간 · 스쿨뱅킹 1~3차 출금일 · 단가 (스쿨뱅킹 주무관 확인 필수)',
    description: '스쿨뱅킹 출금 일정과 미사용자 가상계좌 납부 방법을 안내하는 최종 통신문입니다.',
  },
  {
    id: 'tpl-20',
    bundleId: 'bundle-10',
    docRole: '붙임',
    roleLabel: '붙임 2 (징수 명단)',
    category: '징수·마무리',
    timing: '2026.11.30(월) 기안 · 12.01~09 납부',
    title: '[붙임] 졸업앨범 구입 징수 대상 명단 (빈 양식)',
    fileName: '20_징수대상명단_빈양식.xlsx',
    previewImages: pages('20_징수대상명단_빈양식', 1),
    ext: 'XLSX',
    editPoints: '유·6·9·12학년 탭의 샘플 2행을 지우고 최종 명단 입력 (총괄 탭 수식 자동 연동)',
    description: '학생 실명이 제거되고 샘플 2행과 총괄 집계 수식이 보존된 스쿨뱅킹 제출용 엑셀입니다.',
  },

  // Bundle 11: 학교 보관용 품의
  {
    id: 'tpl-21',
    bundleId: 'bundle-11',
    docRole: '품의·서식',
    roleLabel: '예산 품의서',
    category: '징수·마무리',
    timing: '2026.12월 초',
    title: '교원 및 학교 보관용 졸업앨범 품의서',
    fileName: '21_학교보관용_앨범품의_양식.xlsx',
    previewImages: pages('21_학교보관용_앨범품의_양식', 1),
    ext: 'XLSX',
    editPoints: '교사용·학교 보관용 총 부수(예: 46권) · 계약 단가 · 요구일 수정',
    description: '학생 징수 대상에서 제외되는 교원·학교 보관용 앨범을 학교 예산으로 별도 품의하는 양식입니다.',
  },

  // Bundle 12: 최종 검수조서 · 검수사진
  {
    id: 'tpl-18',
    bundleId: 'bundle-12',
    docRole: '품의·서식',
    roleLabel: '검수조서',
    category: '징수·마무리',
    timing: '2026.12.14(월) 납품·검수',
    title: '졸업앨범 최종 물품 검수조서',
    fileName: '18_최종_검수조서_양식.hwp',
    previewImages: pages('18_최종_검수조서_양식', 1),
    ext: 'HWP',
    editPoints: '납품처([업체명]) · 납품일/검수일 · 학년별 수량/금액 · 검수자/입회자 서명',
    description: '최종 납품 수령 후 수량·품질 이상 없음을 확인하고 대금 지급을 승인하는 검수조서입니다.',
  },
  {
    id: 'tpl-18-1',
    bundleId: 'bundle-12',
    docRole: '붙임',
    roleLabel: '붙임 1 (검수 사진)',
    category: '징수·마무리',
    timing: '2026.12.14(월) 납품·검수',
    title: '[붙임] 최종 납품 앨범 검수 사진 대지',
    fileName: '18_1_최종_앨범검수사진.pdf',
    previewImages: pages('18_1_최종_앨범검수사진', 1),
    ext: 'PDF',
    editPoints: '최종 납품 시 어떤 구도로 검수 사진을 찍어 제출하는지 참고',
    description: '최종 물품 검수조서에 함께 첨부한 2026 졸업앨범 실물 검수 사진 대지입니다.',
  },
];
