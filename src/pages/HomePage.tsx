import React, { useState } from 'react';
import { ArrowRight, Calendar, FileText, MessageSquare, Link2, ChevronDown, ChevronUp, Sparkles, ZoomIn, HardDrive } from 'lucide-react';
import { GOLDEN_RULES, LETTER_FROM_PREDECESSOR, MONTH_QUICK_ITEMS } from '../data/siteConfig';
import { ImageLightbox, type LightboxSlide } from '../components/ImageLightbox';
import { GradeRolesSection } from '../components/GradeRolesSection';
import type { RouteKey } from '../components/SearchModal';

const HERO_SLIDES: LightboxSlide[] = [
  {
    src: './previews/home_hero_webtoon.webp',
    title: '2026 호치민시한국국제학교 졸업앨범 메인 일러스트',
    subtitle: '9학년 전체 잔디밭 단체 사진 기반 네이버 웹툰 스타일 변환본 (16:9)',
    downloadHref: './previews/home_hero_webtoon.webp',
    downloadName: '2026_KIS_졸업앨범_메인일러스트.webp',
  },
];

interface HomePageProps {
  onNavigate: (route: RouteKey, detail?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const currentMonth = new Date().getMonth() + 1;
  const defaultIdx = MONTH_QUICK_ITEMS.findIndex((m) => m.monthNum === currentMonth);
  const [selectedMonthId, setSelectedMonthId] = useState(
    defaultIdx >= 0 ? MONTH_QUICK_ITEMS[defaultIdx].id : 'm3'
  );
  const [letterOpen, setLetterOpen] = useState(true);
  const [heroZoomIdx, setHeroZoomIdx] = useState<number | null>(null);

  const selectedMonth = MONTH_QUICK_ITEMS.find((m) => m.id === selectedMonthId) ?? MONTH_QUICK_ITEMS[0];

  return (
    <div className="space-y-14 pb-12">
      {/* 1. Apple Store Style Hero Header */}
      <section className="pt-4 sm:pt-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="text-[34px] sm:text-[46px] font-bold tracking-[-0.03em] leading-[1.16]">
              <span className="text-[#1D1D1F]">2026 졸업앨범 인수인계서.</span>{' '}
              <span className="text-[#6E6E73]">다음 담당자님께 드리는 1년의 기록.</span>
            </h1>
          </div>

          <div className="apple-card px-5 py-4 grid grid-cols-2 gap-x-6 gap-y-2 text-[13px] min-w-[270px]">
            <div>
              <div className="text-[#6E6E73] text-[11.5px]">제작 방식</div>
              <div className="font-bold text-[#1D1D1F]">전 과정 외주 · 공개입찰</div>
            </div>
            <div>
              <div className="text-[#6E6E73] text-[11.5px]">최종 납품</div>
              <div className="font-bold text-[#0071E3] font-mono-num">2026.12.14 (587부)</div>
            </div>
            <div>
              <div className="text-[#6E6E73] text-[11.5px]">기안·서식</div>
              <div className="font-bold text-[#1D1D1F]">13세트 · 38개 (기안+붙임)</div>
            </div>
            <div>
              <div className="text-[#6E6E73] text-[11.5px]">실제 기록</div>
              <div className="font-bold text-[#1D1D1F]">쿨메신저 23건 · 링크 21종</div>
            </div>
          </div>
        </div>

        {/* Hero Webtoon Illustration Banner (16:9) */}
        <div className="mt-7">
          <button
            type="button"
            onClick={() => setHeroZoomIdx(0)}
            className="relative w-full rounded-[26px] overflow-hidden border border-black/8 shadow-[0_12px_36px_rgba(0,0,0,0.06)] bg-[#EBF3E8] group block text-left"
            aria-label="2026 졸업앨범 메인 웹툰 일러스트 크게 보기"
          >
            <img
              src="./previews/home_hero_webtoon.webp"
              alt="2026 호치민시한국국제학교 졸업앨범 9학년 잔디밭 단체 웹툰 일러스트"
              fetchPriority="high"
              className="w-full aspect-[16/9] object-cover block transition-transform duration-500 group-hover:scale-[1.015]"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 via-black/15 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 px-5 sm:px-7 py-4 flex items-end justify-between gap-3">
              <div className="text-white drop-shadow-sm">
                <div className="text-[12px] sm:text-[13px] font-semibold text-white/85">
                  KOREAN INTERNATIONAL SCHOOL IN HCMC · 2026 YEARBOOK
                </div>
                <div className="text-[15px] sm:text-[18px] font-bold tracking-[-0.015em]">
                  함께 만든 2026 졸업앨범의 기억을 다음 담당자님께 전합니다
                </div>
              </div>
              <span className="shrink-0 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[#1D1D1F] text-[12px] font-semibold inline-flex items-center gap-1.5 shadow-sm group-hover:bg-white transition-colors no-print">
                <ZoomIn className="w-3.5 h-3.5" /> 크게 보기
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* 2. 전임자의 편지 */}
      <section>
        <div className="apple-card p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#BF4800] mb-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>인수인계 안내 · {LETTER_FROM_PREDECESSOR.subtitle}</span>
              </div>
              <h2 className="text-[20px] sm:text-[23px] font-bold tracking-[-0.02em] text-[#1D1D1F]">
                {LETTER_FROM_PREDECESSOR.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setLetterOpen((v) => !v)}
              className="btn-apple-ghost px-3 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1 shrink-0"
            >
              {letterOpen ? (
                <>접기 <ChevronUp className="w-4 h-4" /></>
              ) : (
                <>편지 읽기 <ChevronDown className="w-4 h-4" /></>
              )}
            </button>
          </div>

          {letterOpen && (
            <div className="mt-5 space-y-4 text-[15px] leading-[1.75] text-[#3A3A3C] max-w-[76ch]">
              {LETTER_FROM_PREDECESSOR.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}

              <div className="rounded-2xl bg-gradient-to-br from-[#F6F9FF] to-[#F5F5F7] border border-[#0071E3]/15 px-5 py-4 sm:px-6 sm:py-5 space-y-1.5">
                <div className="text-[15.5px] sm:text-[16.5px] font-bold text-[#1D1D1F] tracking-[-0.015em]">
                  “{LETTER_FROM_PREDECESSOR.guidanceTitle}”
                </div>
                <p className="text-[14.2px] leading-[1.75] text-[#3A3A3C]">
                  {LETTER_FROM_PREDECESSOR.guidanceBody}
                </p>
              </div>

              <p className="text-[14.5px] text-[#3A3A3C]">{LETTER_FROM_PREDECESSOR.closing}</p>
              <p className="pt-1 text-[13.5px] font-semibold text-[#6E6E73]">
                — {LETTER_FROM_PREDECESSOR.signoff}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 3. 2026년 월별 진행 요약 쉘프 */}
      <section className="space-y-4">
        <h2 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.025em]">
          <span className="text-[#1D1D1F]">2026년에는 이렇게 진행했습니다.</span>{' '}
          <span className="text-[#6E6E73]">월을 누르면 그달의 과정을 바로 봅니다.</span>
        </h2>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="월별 진행 과정">
          {MONTH_QUICK_ITEMS.map((m) => {
            const active = m.id === selectedMonth.id;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedMonthId(m.id)}
                className={`px-4.5 py-2.5 rounded-full text-[15px] font-bold shrink-0 transition-all ${
                  active
                    ? 'bg-[#1D1D1F] text-white shadow-sm'
                    : 'bg-white text-[#1D1D1F] hover:bg-black/5 border border-black/8'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <div className="apple-card p-6 sm:p-7">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-3 flex-1">
              <div className="text-[12.5px] font-semibold text-[#0071E3]">{selectedMonth.phaseLabel}</div>
              <h3 className="text-[20px] sm:text-[22px] font-bold text-[#1D1D1F] tracking-[-0.02em]">
                {selectedMonth.label} · {selectedMonth.headline}
              </h3>
              <ul className="space-y-2 text-[14.5px] text-[#3A3A3C] leading-relaxed">
                {selectedMonth.tasks.map((t, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3] mt-2 shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 px-4 py-3 rounded-2xl bg-[#F5F5F7] text-[13.5px] text-[#1D1D1F]">
                <span className="font-semibold text-[#BF4800] mr-1.5">현장 팁</span>
                {selectedMonth.highlightTip}
              </div>
            </div>

            <div className="flex flex-row md:flex-col gap-2.5 shrink-0 flex-wrap">
              <button
                type="button"
                onClick={() => onNavigate('roadmap', selectedMonth.phaseId)}
                className="btn-apple-blue px-4 py-2.5 text-[13.5px] font-semibold inline-flex items-center justify-center gap-1.5"
              >
                <Calendar className="w-4 h-4" />
                해당 단계 자세히 보기
              </button>
              <button
                type="button"
                onClick={() => onNavigate('templates', selectedMonth.templateCategory)}
                className="btn-apple-ghost px-4 py-2.5 text-[13.5px] font-semibold inline-flex items-center justify-center gap-1.5"
              >
                <FileText className="w-4 h-4" />
                기안·서식 미리보기
              </button>
              <button
                type="button"
                onClick={() => onNavigate('messages')}
                className="btn-apple-ghost px-4 py-2.5 text-[13.5px] font-semibold inline-flex items-center justify-center gap-1.5"
              >
                <MessageSquare className="w-4 h-4" />
                쿨메신저 실제 기록
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 2026년 경험으로 정리한 핵심 5가지 */}
      <section className="space-y-4">
        <h2 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.025em]">
          <span className="text-[#1D1D1F]">2026년 경험으로 정리한 핵심 5가지.</span>{' '}
          <span className="text-[#6E6E73]">실제 진행 기록을 바탕으로 정리한 참고 포인트.</span>
        </h2>

        <div className="flex gap-5 overflow-x-auto no-scrollbar pb-3 snap-x snap-mandatory">
          {GOLDEN_RULES.map((rule) => (
            <div
              key={rule.num}
              className={`snap-start shrink-0 w-[300px] sm:w-[340px] p-7 flex flex-col justify-between apple-card-hover ${
                rule.dark ? 'apple-card-dark' : 'apple-card'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[12px] font-semibold ${rule.dark ? 'text-[#A1A1A6]' : 'text-[#BF4800]'}`}>
                    {rule.eyebrow}
                  </span>
                  <span className={`font-mono-num text-[13px] font-bold ${rule.dark ? 'text-white/50' : 'text-black/25'}`}>
                    {rule.num}
                  </span>
                </div>
                <h3 className={`text-[20px] font-bold tracking-[-0.02em] leading-snug mb-2.5 ${rule.dark ? 'text-white' : 'text-[#1D1D1F]'}`}>
                  {rule.title}
                </h3>
                <p className={`text-[14px] font-medium leading-relaxed mb-3 ${rule.dark ? 'text-[#D1D1D6]' : 'text-[#1D1D1F]/80'}`}>
                  {rule.summary}
                </p>
                <p className={`text-[13px] leading-relaxed ${rule.dark ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'}`}>
                  {rule.detail}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate(rule.linkRoute.replace('#/', '') as RouteKey)}
                className={`mt-6 inline-flex items-center gap-1 text-[13.5px] font-semibold ${
                  rule.dark ? 'text-[#2997FF] hover:underline' : 'text-[#0071E3] hover:underline'
                }`}
              >
                자세히 보기 <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 4.5. 2026 주무부서(9학년부) · 학년별 담당자 및 역할 구분 */}
      <GradeRolesSection defaultExpandedTable={false} />

      {/* 5. 2026 실제 자료 아카이브 4종 */}
      <section className="space-y-4">
        <h2 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.025em]">
          <span className="text-[#1D1D1F]">2026 실제 자료 아카이브.</span>{' '}
          <span className="text-[#6E6E73]">원본 그대로 보고 바로 꺼내 쓰세요.</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: <Calendar className="w-6 h-6 text-[#0071E3]" />,
              eyebrow: '전년 12월 ~ 12월 14일',
              title: '2026 진행 과정',
              desc: '1년간 실제로 추진한 7단계 흐름과 각 시기별 핵심 결정 기록',
              route: 'roadmap' as RouteKey,
            },
            {
              icon: <FileText className="w-6 h-6 text-[#8E2438]" />,
              eyebrow: '기안 + 붙임 13세트 완비',
              title: '기안·서식 38개',
              desc: '학운위·계획·입찰·촬영·징수·검수 기안문과 붙임 PDF/HWP 미리보기',
              route: 'templates' as RouteKey,
            },
            {
              icon: <MessageSquare className="w-6 h-6 text-[#D9822B]" />,
              eyebrow: '날짜순 원본 캡처 그대로',
              title: '쿨메신저 기록 23건',
              desc: '2025.12.23부터 2026.11.16까지 실제 발송한 쿨메신저 전체 기록',
              route: 'messages' as RouteKey,
            },
            {
              icon: <Link2 className="w-6 h-6 text-[#2E7D4F]" />,
              eyebrow: '구글시트 · 패들렛 · 캔바',
              title: '협업 링크 21종',
              desc: '조사·일정·조편성·검수에 실제 사용한 구글시트·폼·패들렛·캔바 링크',
              route: 'tools' as RouteKey,
            },
          ].map((card) => (
            <button
              key={card.title}
              type="button"
              onClick={() => onNavigate(card.route)}
              className="apple-card apple-card-hover p-6 text-left flex flex-col justify-between gap-4"
            >
              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#F5F5F7] flex items-center justify-center mb-4">
                  {card.icon}
                </div>
                <div className="text-[12px] font-semibold text-[#6E6E73] mb-1">{card.eyebrow}</div>
                <h3 className="text-[19px] font-bold text-[#1D1D1F] tracking-[-0.02em] mb-1.5">{card.title}</h3>
                <p className="text-[13.5px] text-[#6E6E73] leading-relaxed">{card.desc}</p>
              </div>
              <span className="text-[13.5px] font-semibold text-[#0071E3] inline-flex items-center gap-1">
                열어보기 <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onNavigate('backup')}
          className="w-full apple-card apple-card-hover p-5 sm:p-6 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-[#EEF6FF] flex items-center justify-center shrink-0">
              <HardDrive className="w-6 h-6 text-[#0071E3]" />
            </div>
            <div>
              <div className="text-[12px] font-semibold text-[#0071E3]">학교 Google 공유 드라이브 · -- 2026 앨범 BackUp</div>
              <h3 className="text-[18px] font-bold text-[#1D1D1F] tracking-[-0.02em]">
                2025·2026 최종 앨범 PDF & 6·9·12학년 원본 사진 백업
              </h3>
              <p className="text-[13.5px] text-[#6E6E73] mt-0.5">
                공유 드라이브 위치 안내 캡처와 바로가기 링크를 한눈에 확인하세요.
              </p>
            </div>
          </div>
          <span className="text-[13.5px] font-semibold text-[#0071E3] inline-flex items-center gap-1 shrink-0">
            백업 자료실 보기 <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </button>
      </section>

      <ImageLightbox
        slides={HERO_SLIDES}
        index={heroZoomIdx}
        onClose={() => setHeroZoomIdx(null)}
        onChangeIndex={setHeroZoomIdx}
      />
    </div>
  );
};
