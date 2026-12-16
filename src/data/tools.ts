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

export interface ScriptItem {
  id: string;
  title: string;
  subtitle: string;
  steps: string[];
  code: string;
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

export const APPS_SCRIPTS: ScriptItem[] = [
  {
    id: 'script-photo',
    title: '교직원 명단 구글시트 — 사진 자동 삽입 (Drive 연동)',
    subtitle: '구글 드라이브 폴더의 성함.jpg 사진들을 시트의 [성함] 칸과 매칭해 [사진] 칸에 자동 배치합니다.',
    steps: [
      '구글 드라이브에 교직원 사진 폴더를 만들고 파일명을 "성함.jpg" (예: 홍길동.jpg) 형태로 저장합니다.',
      '폴더 URL의 folders/ 뒤에 나오는 문자열(폴더 ID)을 복사해 코드의 FOLDER_ID에 붙여 넣습니다.',
      '교직원 명단 구글 스프레드시트 상단 [확장 프로그램] → [Apps Script]에 코드를 붙여 넣고 저장합니다.',
      '함수 목록에서 [사진넣기_드라이브]를 선택해 실행합니다. (최초 1회 권한 승인 필요)',
    ],
    code: `/**
 * KIS 졸업앨범 교직원 명단 — 구글 드라이브 사진 자동 삽입 스크립트
 */
const FOLDER_ID = '여기에_구글드라이브_폴더_ID_입력';

function 사진넣기_드라이브() {
  const sheet = SpreadsheetApp.getActiveSheet();
  const values = sheet.getDataRange().getValues();

  // 1. '성함'과 '사진' 머리글 위치 자동 탐색 (상위 10행 이내)
  let headRow = -1, nameCol = -1, photoCol = -1;
  for (let r = 0; r < Math.min(values.length, 10); r++) {
    const n = values[r].indexOf('성함');
    const p = values[r].indexOf('사진');
    if (n >= 0 && p >= 0) {
      headRow = r; nameCol = n; photoCol = p;
      break;
    }
  }
  if (headRow < 0) {
    SpreadsheetApp.getUi().alert("'성함'과 '사진' 머리글을 찾지 못했습니다.");
    return;
  }

  // 2. 드라이브 폴더에서 파일명(확장자 제외) -> Data URL 맵 생성
  const folder = DriveApp.getFolderById(FOLDER_ID);
  const files = folder.getFiles();
  const photoMap = {};
  while (files.hasNext()) {
    const file = files.next();
    const mime = file.getMimeType();
    if (!mime.startsWith('image/')) continue;
    const baseName = file.getName().replace(/\\.[^/.]+$/, '').trim();
    const b64 = Utilities.base64Encode(file.getBlob().getBytes());
    photoMap[baseName] = 'data:' + mime + ';base64,' + b64;
  }

  // 3. 성함 매칭 후 셀 이미지 삽입
  let done = 0;
  const missing = [];
  for (let r = headRow + 1; r < values.length; r++) {
    const name = String(values[r][nameCol]).trim();
    if (!name) continue;
    const src = photoMap[name];
    if (!src) { missing.push(name); continue; }
    const img = SpreadsheetApp.newCellImage().setSourceUrl(src).setAltTextTitle(name).build();
    sheet.getRange(r + 1, photoCol + 1).setValue(img);
    sheet.setRowHeight(r + 1, 90);
    done++;
  }

  sheet.setColumnWidth(photoCol + 1, 75);
  SpreadsheetApp.getUi().alert(
    '사진 ' + done + '장을 넣었습니다.' +
    (missing.length ? '\\n사진 없음 (' + missing.length + '명): ' + missing.join(', ') : '')
  );
}`,
  },
  {
    id: 'script-roster',
    title: '최종 구입자 명단 구글시트 자동 생성 (O/X 드롭다운·집계표)',
    subtitle: '유치원·6·9·12학년 색상 탭, 학번 텍스트 고정, O/X 드롭다운, 우측 실시간 집계표를 1초 만에 세팅합니다.',
    steps: [
      '새 구글 스프레드시트를 만들고 [확장 프로그램] → [Apps Script]를 엽니다.',
      '기존 코드를 지우고 아래 코드를 전체 붙여 넣은 뒤, 하단 ROSTER_* 샘플을 올해 명단(또는 빈 배열 [])으로 바꿉니다.',
      '저장(Cmd+S / Ctrl+S) 후 함수 목록에서 [앨범명단시트생성]을 선택해 실행합니다.',
      '권한 승인 팝업이 뜨면 [검토 → 고급 → 안전하지 않음으로 이동 → 허용]을 눌러 완료합니다.',
    ],
    code: `/**
 * KIS 졸업앨범 최종 구입자 명단 시트 자동 생성 스크립트 (범용 템플릿)
 */
function 앨범명단시트생성() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const tabConfigs = [
    { name: '유치원', rows: ROSTER_KINDER, color: '#F59E0B' },
    { name: '6학년', rows: ROSTER_6, color: '#10B981' },
    { name: '9학년', rows: ROSTER_9, color: '#3B82F6' },
    { name: '12학년', rows: ROSTER_12, color: '#1E3A8A' }
  ];

  const existingDefaultNames = ['시트1', 'Sheet1'];
  const targetNames = tabConfigs.map(t => t.name);

  for (let i = 0; i < tabConfigs.length; i++) {
    const cfg = tabConfigs[i];
    let sheet = ss.getSheetByName(cfg.name);
    if (!sheet) { sheet = ss.insertSheet(cfg.name); }
    else { sheet.clear(); sheet.clearConditionalFormatRules(); }
    sheet.setTabColor(cfg.color);
    ss.setActiveSheet(sheet);
    ss.moveActiveSheet(i + 1);

    const maxRows = Math.max(200, cfg.rows.length + 1);
    if (sheet.getMaxRows() < maxRows) {
      sheet.insertRowsAfter(sheet.getMaxRows(), maxRows - sheet.getMaxRows());
    }

    sheet.getRange('A1:C1').setValues([['학번', '이름', '구입여부 O/X']])
      .setBackground('#1E3A5F').setFontColor('#FFFFFF').setFontWeight('bold')
      .setFontSize(11).setHorizontalAlignment('center').setVerticalAlignment('center');
    sheet.setRowHeight(1, 28);
    sheet.setFrozenRows(1);

    sheet.setColumnWidth(1, 110);
    sheet.setColumnWidth(2, 130);
    sheet.setColumnWidth(3, 145);
    sheet.setColumnWidth(4, 30);
    sheet.setColumnWidth(5, 130);
    sheet.setColumnWidth(6, 95);

    sheet.getRange(2, 1, maxRows - 1, 1).setNumberFormat('@');
    sheet.getRange(1, 1, maxRows, 3)
      .setHorizontalAlignment('center').setVerticalAlignment('center')
      .setBorder(true, true, true, true, true, true, '#CBD5E1', SpreadsheetApp.BorderStyle.SOLID);

    if (cfg.rows.length > 0) {
      const values = cfg.rows.map(r => [String(r[0]), r[1], '']);
      sheet.getRange(2, 1, values.length, 3).setValues(values);
      sheet.getRange(2, 3, values.length, 1).setFontWeight('bold');
    }

    const rule = SpreadsheetApp.newDataValidation()
      .requireValueInList(['O', 'X'], true)
      .setAllowInvalid(false)
      .setHelpText('O 또는 X를 선택하세요.').build();
    sheet.getRange(2, 3, maxRows - 1, 1).setDataValidation(rule);

    sheet.getRange('E1:F1').setValues([['구분', '인원']])
      .setBackground('#334155').setFontColor('#FFFFFF').setFontWeight('bold')
      .setHorizontalAlignment('center').setVerticalAlignment('center');

    sheet.getRange('E2:F5').setValues([
      ['전체 인원', '=COUNTA(B2:B' + maxRows + ')'],
      ['구입 (O)', '=COUNTIF(C2:C' + maxRows + ',"O")'],
      ['미구입 (X)', '=COUNTIF(C2:C' + maxRows + ',"X")'],
      ['미입력', '=F2-F3-F4']
    ]);
    sheet.getRange('E2:E5').setBackground('#F1F5F9').setFontWeight('bold').setHorizontalAlignment('left');
    sheet.getRange('F2:F5').setFontWeight('bold').setHorizontalAlignment('center');
    sheet.getRange('E1:F5').setBorder(true, true, true, true, true, true, '#CBD5E1', SpreadsheetApp.BorderStyle.SOLID);
  }

  ss.getSheets().forEach(s => {
    const name = s.getName();
    if (targetNames.indexOf(name) === -1 && existingDefaultNames.indexOf(name) !== -1 && s.getLastRow() === 0) {
      ss.deleteSheet(s);
    }
  });

  ss.setActiveSheet(ss.getSheetByName('9학년'));
  SpreadsheetApp.getUi().alert('완료되었습니다! 학번·이름 입력 후 C열에서 O/X를 선택하세요.');
}

// ▼ 샘플 데이터 (올해 명단으로 교체하거나 [] 빈 배열로 두고 시트에 직접 붙여넣기)
const ROSTER_KINDER = [['유-01', '김샘플'], ['유-02', '이예시']];
const ROSTER_6      = [['6101', '박초등'], ['6102', '최예시']];
const ROSTER_9      = [['9101', '정중등'], ['9102', '한예시']];
const ROSTER_12     = [['12101', '강고등'], ['12102', '윤예시']];`,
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
