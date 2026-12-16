import React, { useEffect, useMemo, useState } from 'react';
import { ZoomIn, Copy, Check, Calendar } from 'lucide-react';
import { COOL_MESSENGER_RECORDS } from '../data/coolmessenger';
import { MESSAGE_TEMPLATES } from '../data/messages';
import { ImageLightbox, type LightboxSlide } from '../components/ImageLightbox';

interface MessagesPageProps {
  onCopy: (text: string, label: string) => void;
  focusId?: string;
}

const MONTH_FILTERS = ['전체', '전년 12월', '1월', '3월', '4월', '5월', '9월', '11월'];

export const MessagesPage: React.FC<MessagesPageProps> = ({ onCopy, focusId }) => {
  const [monthFilter, setMonthFilter] = useState('전체');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!focusId) return;
    setMonthFilter('전체');
    const t = setTimeout(() => {
      document.getElementById(focusId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => clearTimeout(t);
  }, [focusId]);

  const visibleRecords = useMemo(
    () =>
      monthFilter === '전체'
        ? COOL_MESSENGER_RECORDS
        : COOL_MESSENGER_RECORDS.filter((r) => r.monthGroup === monthFilter),
    [monthFilter]
  );

  const slides = useMemo<LightboxSlide[]>(
    () =>
      visibleRecords.map((rec) => ({
        src: `./coolmessenger/${encodeURIComponent(rec.imageFile)}`,
        title: `[${rec.date}] ${rec.title}`,
        subtitle: `${rec.phase} — ${rec.summary}`,
        downloadHref: `./coolmessenger/${encodeURIComponent(rec.imageFile)}`,
        downloadName: rec.imageFile,
      })),
    [visibleRecords]
  );

  const handleCopy = (id: string, text: string, label: string) => {
    onCopy(text, label);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1500);
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="pt-4 sm:pt-6">
        <h1 className="text-[32px] sm:text-[40px] font-bold tracking-[-0.03em] leading-[1.18]">
          <span className="text-[#1D1D1F]">쿨메신저 실제 기록.</span>{' '}
          <span className="text-[#6E6E73]">2025.12.23부터 2026.11.16까지, 날짜순 원본 그대로 23건.</span>
        </h1>
      </div>

      {/* Month Filter Bar */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="월별 쿨메신저 필터">
        {MONTH_FILTERS.map((m) => {
          const active = m === monthFilter;
          const count =
            m === '전체'
              ? COOL_MESSENGER_RECORDS.length
              : COOL_MESSENGER_RECORDS.filter((r) => r.monthGroup === m).length;
          return (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setMonthFilter(m)}
              className={`px-4 py-2 rounded-full text-[13.5px] font-semibold shrink-0 transition-colors ${
                active ? 'bg-[#1D1D1F] text-white' : 'bg-white text-[#1D1D1F] hover:bg-black/5 border border-black/6'
              }`}
            >
              {m} ({count})
            </button>
          );
        })}
      </div>

      {/* Chronological Cool Messenger Original Screenshots */}
      <div className="space-y-6">
        {visibleRecords.map((rec, idx) => (
          <article
            key={rec.id}
            id={rec.id}
            className={`apple-card overflow-hidden scroll-mt-16 ${
              focusId === rec.id ? 'ring-2 ring-[#0071E3]' : ''
            }`}
          >
            <div className="p-6 pb-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-num text-[15.5px] font-bold px-3.5 py-1 rounded-full bg-[#1D1D1F] text-white inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#2997FF]" /> {rec.date}
                  </span>
                  <span className="text-[12px] font-semibold text-[#0071E3]">{rec.phase}</span>
                  <span className="font-mono-num text-[11.5px] text-[#86868B]">
                    #{String(rec.order).padStart(2, '0')}
                  </span>
                </div>
                <h2 className="text-[19px] sm:text-[21px] font-bold text-[#1D1D1F] tracking-[-0.02em]">
                  {rec.title}
                </h2>
                <p className="text-[14px] text-[#6E6E73] leading-relaxed">{rec.summary}</p>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="btn-apple-blue px-4 py-2 text-[13px] font-semibold inline-flex items-center gap-1.5 shrink-0 self-start"
              >
                <ZoomIn className="w-3.5 h-3.5" /> 원본 크게 보기
              </button>
            </div>

            {/* Original Screenshot Image As-Is */}
            <div className="px-6 pb-6">
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="w-full rounded-2xl overflow-hidden border border-black/10 bg-[#FAFAFC] hover:border-[#0071E3] transition-colors block text-left group relative"
                aria-label={`${rec.date} 쿨메신저 원본 이미지 크게 보기`}
              >
                <img
                  src={`./coolmessenger/${encodeURIComponent(rec.imageFile)}`}
                  alt={`${rec.date} ${rec.title} 쿨메신저 원본 화면`}
                  loading="lazy"
                  className="w-full h-auto max-h-[680px] object-contain mx-auto bg-white"
                />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Additional Text-only Templates (인사말 요청, 교직원 시안 확인, 징수 기안 확인 등) */}
      <section className="space-y-4 pt-6">
        <h2 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.025em]">
          <span className="text-[#1D1D1F]">함께 쓰면 좋은 추가 안내 문구.</span>{' '}
          <span className="text-[#6E6E73]">조편성 · 인사말씀 · 교직원 시안 · 징수 교차 확인.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MESSAGE_TEMPLATES.filter((m) => ['MSG-09', 'MSG-14', 'MSG-15', 'MSG-18'].includes(m.id)).map((msg) => (
            <article key={msg.id} className="apple-card p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] font-bold text-[#0071E3]">{msg.month}</span>
                  <span className="text-[12px] px-2.5 py-0.5 rounded-full bg-black/[0.05] text-[#6E6E73]">
                    {msg.target}
                  </span>
                </div>
                <h3 className="text-[17px] font-bold text-[#1D1D1F]">{msg.title}</h3>
                <pre className="whitespace-pre-wrap font-sans text-[13px] leading-[1.6] text-[#3A3A3C] bg-[#F5F5F7] rounded-xl p-3.5 max-h-56 overflow-y-auto">
                  {msg.body}
                </pre>
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => handleCopy(msg.id, msg.body, `"${msg.title}" 문구를 복사했습니다.`)}
                  className="btn-apple-blue px-4 py-2 text-[13px] font-semibold inline-flex items-center gap-1.5"
                >
                  {copiedId === msg.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  문구 복사
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ImageLightbox
        slides={slides}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
};
