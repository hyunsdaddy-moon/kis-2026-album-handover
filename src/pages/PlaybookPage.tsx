import React, { useState } from 'react';
import { AlertTriangle, Info, ShieldAlert, ArrowRight, ZoomIn, Download, Bus, ExternalLink } from 'lucide-react';
import {
  COVER_SWATCHES,
  FATAL_ERRORS_TOP5,
  PLAYBOOK_TABS,
  STUDENT_CHECKLIST_ITEMS,
  TEACHER_CHECKLIST_ITEMS,
} from '../data/playbook';
import { ImageLightbox, type LightboxSlide } from '../components/ImageLightbox';

interface PlaybookPageProps {
  initialTabId?: string;
}

const BUS_GUIDE_SLIDES: LightboxSlide[] = [
  {
    src: './previews/outdoor_bus_shooting_guide.webp',
    title: '9-1반부터 5반까지 자유복 야외촬영 버스 진행 안내 (2026 예시)',
    subtitle: '깐빈 공원 자유복 단체·조별(그룹) 촬영 당일 · 버스 냉방 대기 ↔ 조별 순환 촬영 · 카톡 다음 반 정문 앞 대기 콜',
    downloadHref: './previews/outdoor_bus_shooting_guide.webp',
    downloadName: '야외촬영_버스운영_진행안내_예시.webp',
  },
];

export const PlaybookPage: React.FC<PlaybookPageProps> = ({ initialTabId }) => {
  const validInit = PLAYBOOK_TABS.some((t) => t.id === initialTabId) ? initialTabId! : PLAYBOOK_TABS[0].id;
  const [activeTabId, setActiveTabId] = useState(validInit);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const tab = PLAYBOOK_TABS.find((t) => t.id === activeTabId) ?? PLAYBOOK_TABS[0];

  return (
    <div className="space-y-8 pb-12">
      <div className="pt-4 sm:pt-6 space-y-3">
        <h1 className="text-[32px] sm:text-[40px] font-bold tracking-[-0.03em] leading-[1.18]">
          <span className="text-[#1D1D1F]">단계별 실무 가이드.</span>{' '}
          <span className="text-[#6E6E73]">2026년에 이렇게 구성·진행했던 현장 기록.</span>
        </h1>
        <div className="rounded-2xl bg-[#FFF6EB] border border-[#BF4800]/20 px-4 py-3 flex items-start gap-2.5 text-[13.5px] text-[#7C3100] leading-relaxed">
          <AlertTriangle className="w-4 h-4 text-[#BF4800] shrink-0 mt-0.5" />
          <span>
            <strong className="font-bold">참고 안내:</strong> 아래 내용은 고정된 규정이 아니라{' '}
            <strong className="font-semibold">2026학년도에 실제로 구성·진행되었던 기록</strong>입니다. 특히{' '}
            <strong className="font-semibold">예산·입찰·계약·단가·징수·품의 등 돈과 관련된 모든 사항은 반드시 해당 연도 행정실 담당자에게 사전에 확인</strong>하며 진행하세요.
          </span>
        </div>
      </div>

      {/* 6 Tab Segment Strip */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 no-print" role="tablist" aria-label="실무 가이드 주제">
        {PLAYBOOK_TABS.map((t) => {
          const active = t.id === tab.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTabId(t.id)}
              className={`px-4 py-2 rounded-full text-[13.5px] font-semibold shrink-0 transition-all ${
                active ? 'bg-[#1D1D1F] text-white' : 'bg-white text-[#1D1D1F] hover:bg-black/5 border border-black/6'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Active Tab Header */}
      <div className="apple-card p-6 sm:p-8 space-y-6">
        <div className="border-b border-black/6 pb-5">
          <h2 className="text-[24px] sm:text-[26px] font-bold text-[#1D1D1F] tracking-[-0.02em]">{tab.shortTitle}</h2>
          <p className="text-[15px] text-[#6E6E73] mt-1">{tab.subtitle}</p>
        </div>

        <div className="space-y-8">
          {tab.blocks.map((block, idx) => (
            <div key={idx} className="space-y-3">
              <h3 className="text-[18px] font-bold text-[#1D1D1F] tracking-[-0.015em]">{block.heading}</h3>
              <p className="text-[14.5px] text-[#3A3A3C] leading-relaxed">{block.summary}</p>
              <ul className="space-y-2.5 pt-1">
                {block.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[14.5px] text-[#1D1D1F] leading-[1.65]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3] mt-2.5 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {block.callout && (
                <div
                  className={`mt-4 p-4 rounded-2xl border flex items-start gap-3 text-[13.5px] leading-relaxed ${
                    block.callout.type === 'danger'
                      ? 'bg-[#FEF2F2] border-[#D70015]/20 text-[#8E0B18]'
                      : block.callout.type === 'warn'
                      ? 'bg-[#FFF6EB] border-[#BF4800]/20 text-[#7C3100]'
                      : 'bg-[#EEF6FF] border-[#0071E3]/20 text-[#0B3D78]'
                  }`}
                >
                  {block.callout.type === 'danger' ? (
                    <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-[#D70015]" />
                  ) : block.callout.type === 'warn' ? (
                    <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-[#BF4800]" />
                  ) : (
                    <Info className="w-5 h-5 shrink-0 mt-0.5 text-[#0071E3]" />
                  )}
                  <div>
                    <div className="font-bold mb-0.5">{block.callout.title}</div>
                    <div>{block.callout.body}</div>
                  </div>
                </div>
              )}

              {block.links && block.links.length > 0 && (
                <div className="mt-3 p-4 rounded-2xl bg-[#FAFAFC] border border-black/8 space-y-2.5 no-print">
                  {block.linksTitle && (
                    <div className="text-[12.5px] font-bold text-[#6E6E73]">{block.linksTitle}</div>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {block.links.map((lnk) => (
                      <a
                        key={lnk.url}
                        href={lnk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-black/10 hover:border-[#0071E3] hover:text-[#0071E3] text-[13px] font-semibold text-[#1D1D1F] transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                      >
                        <span>{lnk.label}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#0071E3]" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* 야외촬영(깐빈 공원) 블록 바로 아래에 버스 진행 안내 예시 이미지 배치 */}
              {tab.id === 'shooting' && idx === 1 && (
                <div className="mt-5 rounded-2xl border border-black/8 bg-[#FAFAFC] p-4 sm:p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[12px] font-bold px-3 py-1 rounded-full bg-[#EEF6FF] text-[#0051A3] mb-2">
                        <Bus className="w-3.5 h-3.5" /> 2026 깐빈 공원 자유복 그룹 사진 · 실제 안내 예시
                      </span>
                      <h4 className="text-[18px] sm:text-[20px] font-bold tracking-[-0.02em]">
                        <span className="text-[#1D1D1F]">9-1반부터 5반까지 자유복 야외촬영 버스 진행 안내.</span>{' '}
                        <span className="text-[#6E6E73]">담임·학생 사전 공유용.</span>
                      </h4>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 no-print">
                      <button
                        type="button"
                        onClick={() => setLightboxIdx(0)}
                        className="btn-apple-ghost bg-white border border-black/8 px-3.5 py-2 text-[13px] font-semibold inline-flex items-center gap-1.5"
                      >
                        <ZoomIn className="w-4 h-4" /> 크게 보기
                      </button>
                      <a
                        href="./previews/outdoor_bus_shooting_guide.webp"
                        download="야외촬영_버스운영_진행안내_예시.webp"
                        className="btn-apple-blue px-3.5 py-2 text-[13px] font-semibold inline-flex items-center gap-1.5"
                      >
                        <Download className="w-4 h-4" /> 예시 이미지 받기
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxIdx(0)}
                    className="relative w-full rounded-xl overflow-hidden border border-black/8 bg-white group block text-left"
                    aria-label="야외촬영 버스 진행 안내 이미지 크게 보기"
                  >
                    <img
                      src="./previews/outdoor_bus_shooting_guide.webp"
                      alt="9-1반부터 5반까지 사진 촬영 진행 안내 (버스 대기 및 카톡 다음 반 안내)"
                      className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                    <span className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-[#1D1D1F]/80 backdrop-blur-md text-white text-[12px] font-semibold inline-flex items-center gap-1.5">
                      <ZoomIn className="w-3.5 h-3.5" /> 클릭해서 크게 보기
                    </span>
                  </button>

                  <p className="text-[13px] text-[#6E6E73] leading-relaxed">
                    ※ 깐빈 공원 자유복 단체·조별 사진 촬영 당일(5월 12일) 학생·담임 선생님께 미리 공유한 진행 안내도입니다. 촬영이 끝난 조부터 시원한 버스로 복귀해 대기하고, 버스 탑승 담당자가 카톡으로 다음 반 정문 앞 대기를 안내하면 폭염 속에서도 질서 있고 빠르게 촬영할 수 있습니다.
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Special Visual Module: 표지 4색 스와치 (Design Tab) */}
      {tab.id === 'design' && (
        <section className="space-y-4">
          <h3 className="text-[22px] font-bold tracking-[-0.02em]">
            <span className="text-[#1D1D1F]">2026 표지 색상 추천 세트.</span>{' '}
            <span className="text-[#6E6E73]">학년이 올라갈수록 짙어지는 톤 + 무광 은박 통일.</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COVER_SWATCHES.map((sw) => (
              <div key={sw.grade} className="apple-card p-5 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className="w-10 h-10 rounded-full shadow-inner border border-black/10 shrink-0"
                      style={{ backgroundColor: sw.hex }}
                      aria-hidden="true"
                    />
                    <div>
                      <div className="text-[12px] font-semibold text-[#6E6E73]">{sw.grade}</div>
                      <div className="text-[15px] font-bold text-[#1D1D1F]">{sw.colorName}</div>
                    </div>
                  </div>
                  <p className="text-[13.5px] text-[#6E6E73] leading-relaxed">{sw.reason}</p>
                  {sw.actualNote && (
                    <div className="mt-3 rounded-xl bg-[#FFF8EC] border border-[#E69A00]/25 px-3 py-2.5 text-[12.5px] leading-relaxed text-[#7C4A03]">
                      <span className="font-bold">※ 2026 실제 변경:</span> {sw.actualNote}
                    </div>
                  )}
                </div>
                <div className="pt-3 border-t border-black/6 text-[12px] font-semibold text-[#4B5563]">
                  마감: 무광 레더 · {sw.foil}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Special Visual Module: 학생 사진 교체 5단계 흐름 + 시안 검수 TOP 5 오류 + 체크리스트 (Review Tab) */}
      {tab.id === 'review' && (
        <div className="space-y-8">
          {/* 5-Step Student Photo Replacement Visual Flow */}
          <section className="apple-card p-6 sm:p-7 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-[19px] font-bold text-[#1D1D1F] tracking-[-0.015em]">
                  학생 사진 교체 5단계 진행 흐름 (2026 운영 사례)
                </h3>
                <p className="text-[13px] text-[#6E6E73] mt-0.5">
                  인쇄 견본 반별 분철 배부부터 Canva 화살표 교체 표시까지 한눈에 보는 절차입니다.
                </p>
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FEF2F2] text-[#D70015] text-[12px] font-bold self-start sm:self-center shrink-0">
                요청 작성 학생 한해 · 딱 1회만 교체 허용
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-stretch text-[13px]">
              {[
                {
                  step: 'STEP 1',
                  title: '견본 앨범 분철·배부',
                  desc: '사진관 1차 인쇄 견본 앨범을 반별로 잘라 각 학급에 배부',
                },
                {
                  step: 'STEP 2',
                  title: '학생 확인 · 1회 요청',
                  desc: '학생 직접 확인 후 교체 요청 작성 (딱 1회만 허용 원칙)',
                },
                {
                  step: 'STEP 3',
                  title: '담임 → 담당자 명단',
                  desc: '담임교사가 교체 요청 학생 명단을 모아 담당자에게 전달',
                },
                {
                  step: 'STEP 4',
                  title: '구글 드라이브 링크',
                  desc: '사진관에서 해당 학생 촬영 원본 구글 드라이브 링크 제공',
                },
                {
                  step: 'STEP 5',
                  title: '파일명 캡처 → Canva',
                  desc: '파일명이 보이게 캡처해 Canva에 붙이고 화살표로 교체 표시',
                },
              ].map((s, idx) => (
                <div key={s.step} className="flex items-center gap-2">
                  <div className="flex-1 p-4 rounded-2xl bg-[#F5F5F7] h-full flex flex-col justify-start">
                    <div className="text-[11px] font-bold text-[#0071E3] mb-1">{s.step}</div>
                    <div className="font-bold text-[#1D1D1F] mb-1">{s.title}</div>
                    <div className="text-[12.5px] text-[#6E6E73] leading-snug">{s.desc}</div>
                  </div>
                  {idx < 4 && <ArrowRight className="w-4 h-4 text-[#86868B] hidden md:block shrink-0" />}
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-[22px] font-bold tracking-[-0.02em]">
              <span className="text-[#1D1D1F]">2026년 1차 시안 실제 주요 오류 TOP 3.</span>{' '}
              <span className="text-[#6E6E73]">내년엔 이 3가지부터 먼저 확인해 보세요.</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {FATAL_ERRORS_TOP5.map((err, i) => (
                <div key={err.rank} className={i === 0 ? 'apple-card-dark p-6 md:col-span-2' : 'apple-card p-6'}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`font-mono-num text-[12px] font-bold px-2.5 py-0.5 rounded-full ${i === 0 ? 'bg-[#D70015] text-white' : 'bg-[#FEF2F2] text-[#D70015]'}`}>
                      오류 {err.rank}
                    </span>
                    <h4 className={`text-[17px] font-bold ${i === 0 ? 'text-white' : 'text-[#1D1D1F]'}`}>{err.title}</h4>
                  </div>
                  <p className={`text-[14px] leading-relaxed mb-3 ${i === 0 ? 'text-[#D1D1D6]' : 'text-[#3A3A3C]'}`}>
                    {err.detail}
                  </p>
                  <div className={`text-[13px] pt-3 border-t ${i === 0 ? 'border-white/12 text-[#64D2FF]' : 'border-black/6 text-[#0071E3]'} font-medium`}>
                    예방법: {err.prevention}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Downloadable Student & Teacher Checklist */}
          <section className="apple-card p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-black/8">
              <div>
                <h3 className="text-[20px] font-bold text-[#1D1D1F]">1차 시안 검수 체크리스트 (학생용 · 담임용)</h3>
                <p className="text-[13.5px] text-[#6E6E73] mt-0.5">
                  학생용(1쪽)과 담임 선생님용(2쪽) 체크리스트 양식을 다운로드해 학년에 맞게 수정·인쇄해 사용하실 수 있습니다.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0 no-print">
                <a
                  href={`./templates/${encodeURIComponent('1차_시안_검수_체크리스트_학생용_담임용.docx')}`}
                  download="1차_시안_검수_체크리스트_학생용_담임용.docx"
                  className="btn-apple-blue px-4 py-2 text-[13.5px] font-semibold inline-flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" /> 체크리스트 다운로드 (DOCX)
                </a>
                <a
                  href="https://docs.google.com/document/d/1zA2BM07hWaGyR7LOx_xagXN1PvIutJxFxMTvgrQLt4E/edit?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-apple-ghost bg-black/[0.04] px-3.5 py-2 text-[13px] font-semibold inline-flex items-center gap-1.5"
                >
                  구글 독스 원본 <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap justify-between gap-2 text-[13.5px] font-semibold text-[#1D1D1F] bg-[#F5F5F7] px-4 py-2.5 rounded-xl">
                <span>[학생용] 학년/반: ____학년 ____반 ____조</span>
                <span>학번: __________</span>
                <span>이름: __________</span>
                <span>검수일: __________</span>
              </div>
              <div className="table-scroll-region" tabIndex={0} role="region" aria-label="학생용 검수 체크리스트">
                <table className="w-full text-left border-collapse text-[13.5px]">
                  <thead>
                    <tr className="border-b border-black/10 text-[#6E6E73]">
                      <th className="py-2.5 px-3 w-24">구분</th>
                      <th className="py-2.5 px-3">확인 문항</th>
                      <th className="py-2.5 px-3 w-16 text-center">확인</th>
                    </tr>
                  </thead>
                  <tbody>
                    {STUDENT_CHECKLIST_ITEMS.map((row, idx) => (
                      <tr key={idx} className="border-b border-black/6">
                        <td className="py-2.5 px-3 font-semibold text-[#6E6E73]">{row.group}</td>
                        <td className="py-2.5 px-3 text-[#1D1D1F]">{row.item}</td>
                        <td className="py-2.5 px-3 text-center text-[16px]">□</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <div className="flex flex-wrap justify-between gap-2 text-[13.5px] font-semibold text-[#1D1D1F] bg-[#F5F5F7] px-4 py-2.5 rounded-xl">
                <span>[담임 선생님용] 학년/반: ____학년 ____반</span>
                <span>담임: __________</span>
                <span>재학 총원: ____명</span>
                <span>검수일: __________</span>
              </div>
              <div className="table-scroll-region" tabIndex={0} role="region" aria-label="담임용 검수 체크리스트">
                <table className="w-full text-left border-collapse text-[13.5px]">
                  <thead>
                    <tr className="border-b border-black/10 text-[#6E6E73]">
                      <th className="py-2.5 px-3 w-24">구분</th>
                      <th className="py-2.5 px-3">확인 문항</th>
                      <th className="py-2.5 px-3 w-16 text-center">확인</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TEACHER_CHECKLIST_ITEMS.map((row, idx) => (
                      <tr key={idx} className="border-b border-black/6">
                        <td className="py-2.5 px-3 font-semibold text-[#6E6E73]">{row.group}</td>
                        <td className="py-2.5 px-3 text-[#1D1D1F]">{row.item}</td>
                        <td className="py-2.5 px-3 text-center text-[16px]">□</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Special Visual Module: 2단계 행정 기안 흐름도 (Billing Tab) */}
      {tab.id === 'billing' && (
        <section className="apple-card p-6 sm:p-7">
          <h3 className="text-[18px] font-bold text-[#1D1D1F] mb-1">2026년 11~12월 2단계 행정 기안 흐름</h3>
          <p className="text-[13px] text-[#6E6E73] mb-4">
            ※ 2026학년도 진행 기준이며, 단가·출금일·예산 품의 등 금전 관련 절차는 반드시 해당 연도 행정실 담당자와 사전 확인하세요.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-center text-[13.5px]">
            {[
              { step: 'Step 1', title: '1차 내부결재 기안', desc: '최종 구입 희망조사 + 개인정보 동의서' },
              { step: 'Step 2', title: '회수 · 시트 입력', desc: '11/19~25 배부·회수 → 구글시트 확정' },
              { step: 'Step 3', title: '행정실 교차 확인', desc: '스쿨뱅킹 출금일·단가·엑셀 5대 확인' },
              { step: 'Step 4', title: '2차 징수 계획 기안', desc: '납부 안내 통신문 + 스쿨뱅킹 1~3차 출금' },
              { step: 'Step 5', title: '품의 · 납품 검수', desc: '학교보관용 품의 + 12/14 검수조서 완료' },
            ].map((s, idx) => (
              <div key={s.step} className="flex items-center gap-2">
                <div className="flex-1 p-4 rounded-2xl bg-[#F5F5F7] h-full">
                  <div className="text-[11px] font-bold text-[#0071E3] mb-1">{s.step}</div>
                  <div className="font-bold text-[#1D1D1F] mb-1">{s.title}</div>
                  <div className="text-[12.5px] text-[#6E6E73] leading-snug">{s.desc}</div>
                </div>
                {idx < 4 && <ArrowRight className="w-4 h-4 text-[#86868B] hidden md:block shrink-0" />}
              </div>
            ))}
          </div>
        </section>
      )}

      <ImageLightbox
        slides={BUS_GUIDE_SLIDES}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
};
