import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  FileText,
  MessageSquare,
  Link2,
  Printer,
  X,
  Download,
  ZoomIn,
  ExternalLink,
  Copy,
  Check,
  Calendar,
  Layers,
  Bus,
} from 'lucide-react';
import { ROADMAP_PHASES, type RoadmapPhase } from '../data/roadmap';
import { DOCUMENT_BUNDLES, TEMPLATE_FILES, type DocRole, type TemplateFile } from '../data/templates';
import { COOL_MESSENGER_RECORDS } from '../data/coolmessenger';
import { COLLAB_LINKS } from '../data/tools';
import { ImageLightbox, type LightboxSlide } from '../components/ImageLightbox';
import type { RouteKey } from '../components/SearchModal';

interface RoadmapPageProps {
  onNavigate: (route: RouteKey, detail?: string) => void;
  onCopy: (text: string, label: string) => void;
  focusPhaseId?: string;
}

type PopupKind = 'templates' | 'messages' | 'links';

interface ActivePopup {
  phase: RoadmapPhase;
  kind: PopupKind;
}

const GRADE_STYLE: Record<string, string> = {
  유치원: 'bg-[#FFF6EB] text-[#A66E1F]',
  '6학년': 'bg-[#EDF8F1] text-[#235E44]',
  '9학년': 'bg-[#FDF0F2] text-[#8E2438]',
  '12학년': 'bg-[#EEF3FA] text-[#1D3C6A]',
  공통: 'bg-black/[0.045] text-[#6E6E73]',
};

const ROLE_BADGE: Record<DocRole, string> = {
  기안문: 'bg-[#1D1D1F] text-white',
  붙임: 'bg-[#0071E3] text-white',
  '품의·서식': 'bg-[#2E7D4F] text-white',
  참고자료: 'bg-black/[0.07] text-[#3A3A3C]',
};

const EXT_BADGE: Record<string, string> = {
  HWP: 'bg-[#EEF6FF] text-[#0071E3]',
  HWPX: 'bg-[#EEF6FF] text-[#0071E3]',
  XLSX: 'bg-[#EDF8F1] text-[#1D8A4E]',
  PDF: 'bg-[#FDF0F2] text-[#8E2438]',
};

export const RoadmapPage: React.FC<RoadmapPageProps> = ({ onNavigate, onCopy, focusPhaseId }) => {
  const [popup, setPopup] = useState<ActivePopup | null>(null);
  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!focusPhaseId) return;
    const t = setTimeout(() => {
      document.getElementById(focusPhaseId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    return () => clearTimeout(t);
  }, [focusPhaseId]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (popup) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [popup]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e: PointerEvent) => { pressedOutside = isOutside(e); };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) setPopup(null);
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const countPhaseFiles = (phase: RoadmapPhase) =>
    TEMPLATE_FILES.filter((f) => phase.relatedBundles.includes(f.bundleId)).length;

  const popupBundles = useMemo(() => {
    if (!popup || popup.kind !== 'templates') return [];
    return popup.phase.relatedBundles
      .map((bid) => {
        const b = DOCUMENT_BUNDLES.find((x) => x.id === bid);
        if (!b) return null;
        const files = TEMPLATE_FILES.filter((f) => f.bundleId === bid);
        return { bundle: b, files };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [popup]);

  const popupMessages = useMemo(() => {
    if (!popup || popup.kind !== 'messages') return [];
    return popup.phase.relatedMessages
      .map((id) => COOL_MESSENGER_RECORDS.find((c) => c.id === id))
      .filter((c): c is NonNullable<typeof c> => Boolean(c));
  }, [popup]);

  const popupLinks = useMemo(() => {
    if (!popup || popup.kind !== 'links') return [];
    return popup.phase.relatedLinks
      .map((id) => COLLAB_LINKS.find((l) => l.id === id))
      .filter((l): l is NonNullable<typeof l> => Boolean(l));
  }, [popup]);

  const openVisualExampleZoom = (ex: NonNullable<(typeof DOCUMENT_BUNDLES)[number]['visualExample']>) => {
    setLightboxSlides([
      {
        src: ex.imageSrc,
        title: ex.title,
        subtitle: ex.summary,
        downloadHref: ex.imageSrc,
        downloadName: ex.downloadName,
      },
    ]);
    setLightboxIdx(0);
  };

  const openFileZoom = (tpl: TemplateFile) => {
    setLightboxSlides(
      tpl.previewImages.map((img, i) => ({
        src: `./previews/${encodeURIComponent(img)}`,
        title: `${tpl.title} (${i + 1} / ${tpl.previewImages.length}쪽)`,
        subtitle: `${tpl.roleLabel} · ${tpl.timing} · ${tpl.editPoints}`,
        downloadHref: `./templates/${encodeURIComponent(tpl.fileName)}`,
        downloadName: tpl.fileName,
      }))
    );
    setLightboxIdx(0);
  };

  const openMessageZoom = (idx: number) => {
    setLightboxSlides(
      popupMessages.map((rec) => ({
        src: `./coolmessenger/${encodeURIComponent(rec.imageFile)}`,
        title: `[${rec.date}] ${rec.title}`,
        subtitle: rec.summary,
        downloadHref: `./coolmessenger/${encodeURIComponent(rec.imageFile)}`,
        downloadName: rec.imageFile,
      }))
    );
    setLightboxIdx(idx);
  };

  const handleCopyLink = (id: string, url: string, title: string) => {
    onCopy(url, `"${title}" 링크를 복사했습니다.`);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1500);
  };

  const totalPopupFiles = popupBundles.reduce((sum, b) => sum + b.files.length, 0);

  return (
    <div className="space-y-8 pb-12">
      <div className="pt-4 sm:pt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-[32px] sm:text-[40px] font-bold tracking-[-0.03em] leading-[1.18]">
            <span className="text-[#1D1D1F]">2026 진행 과정.</span>{' '}
            <span className="text-[#6E6E73]">전년 12월부터 12월 14일 납품까지의 실제 기록.</span>
          </h1>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="btn-apple-ghost px-4 py-2 text-[13px] font-semibold inline-flex items-center gap-1.5 self-start sm:self-end shrink-0 no-print"
        >
          <Printer className="w-4 h-4" /> 전체 과정 인쇄
        </button>
      </div>

      {/* Phase Quick Jump Pills — 큰 월 표시 */}
      <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1 no-print">
        {ROADMAP_PHASES.map((phase) => (
          <a
            key={phase.id}
            href="#/roadmap"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(phase.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="px-4 py-2 rounded-full bg-white text-[#1D1D1F] hover:bg-[#1D1D1F] hover:text-white border border-black/8 shrink-0 transition-colors flex items-center gap-2"
          >
            <span className="text-[14.5px] font-bold">{phase.period}</span>
            <span className="text-[11.5px] opacity-60 font-semibold">{phase.code}</span>
          </a>
        ))}
      </div>

      {/* 7 Phase Story Timeline */}
      <div className="space-y-6">
        {ROADMAP_PHASES.map((phase) => {
          const isFocused = focusPhaseId === phase.id;
          const fileCount = countPhaseFiles(phase);
          return (
            <section
              key={phase.id}
              id={phase.id}
              className={`apple-card p-6 sm:p-8 scroll-mt-16 ${isFocused ? 'ring-2 ring-[#0071E3]' : ''}`}
            >
              {/* Emphasized Month & 2026 Exact Date Header */}
              <div className="pb-5 border-b border-black/8 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-4 py-1.5 rounded-full bg-[#1D1D1F] text-white text-[18px] sm:text-[20px] font-bold tracking-[-0.02em] inline-flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#2997FF]" />
                      {phase.period}
                    </span>
                    <span className="px-3.5 py-1.5 rounded-full bg-[#EEF6FF] text-[#0051A3] font-mono-num text-[14px] sm:text-[15px] font-bold">
                      2026 실제: {phase.exactRange2026}
                    </span>
                    <span className="text-[12.5px] font-bold text-[#6E6E73]">{phase.code}</span>
                  </div>
                  <h2 className="text-[21px] sm:text-[24px] font-bold text-[#1D1D1F] tracking-[-0.02em] pt-0.5">
                    {phase.title}
                  </h2>
                  <p className="text-[14.5px] text-[#6E6E73]">{phase.goal}</p>
                </div>
              </div>

              {phase.warning && (
                <div className="mt-4 px-4 py-3 rounded-2xl bg-[#FFF6EB] border border-[#D9822B]/20 flex items-start gap-2.5 text-[13.5px] text-[#8A3B00]">
                  <AlertTriangle className="w-4 h-4 text-[#BF4800] shrink-0 mt-0.5" />
                  <span>{phase.warning}</span>
                </div>
              )}

              {/* Chronological Items with Prominent 2026 Exact Dates */}
              <ol className="mt-5 divide-y divide-black/[0.05]">
                {phase.items.map((item) => (
                  <li key={item.id} className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 py-3 text-[15px] text-[#1D1D1F]">
                    <span className="font-mono-num text-[14px] sm:text-[14.5px] font-bold px-3 py-1 rounded-lg bg-[#EEF6FF] text-[#0051A3] shrink-0 self-start sm:w-[172px] text-center">
                      {item.date2026}
                    </span>
                    <div className="flex-1 flex flex-wrap items-center gap-2 leading-relaxed font-medium">
                      <span>{item.text}</span>
                      {item.link && (
                        <a
                          href={item.link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EEF6FF] text-[#0071E3] hover:bg-[#0071E3] hover:text-white text-[12.5px] font-semibold transition-colors no-print"
                        >
                          {item.link.label}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {item.gradeTag && item.gradeTag !== '공통' && (
                        <span className={`text-[11.5px] font-semibold px-2.5 py-0.5 rounded-full ${GRADE_STYLE[item.gradeTag]}`}>
                          {item.gradeTag}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ol>

              {/* Phase 4: 깐빈 공원 자유복 야외촬영 버스 진행 안내 이미지 */}
              {phase.id === 'phase-4' && (() => {
                const shootEx = DOCUMENT_BUNDLES.find((b) => b.id === 'bundle-08')?.visualExample;
                if (!shootEx) return null;
                return (
                  <div className="mt-5 rounded-2xl border border-black/8 bg-[#FAFAFC] p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                    <div className="lg:col-span-7">
                      <button
                        type="button"
                        onClick={() => openVisualExampleZoom(shootEx)}
                        className="relative w-full rounded-xl overflow-hidden border border-black/8 bg-white group block text-left"
                        aria-label={`${shootEx.title} 크게 보기`}
                      >
                        <img
                          src={shootEx.imageSrc}
                          alt={shootEx.title}
                          loading="lazy"
                          className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.01]"
                        />
                        <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#1D1D1F]/80 backdrop-blur-md text-white text-[11.5px] font-semibold inline-flex items-center gap-1">
                          <ZoomIn className="w-3 h-3" /> 크게 보기
                        </span>
                      </button>
                    </div>
                    <div className="lg:col-span-5 space-y-3">
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold px-2.5 py-1 rounded-full bg-[#EEF6FF] text-[#0051A3]">
                          <Bus className="w-3.5 h-3.5" />
                          {shootEx.eyebrow}
                        </span>
                        <h3 className="text-[16.5px] font-bold text-[#1D1D1F] mt-2 leading-snug">
                          {shootEx.title}
                        </h3>
                        <p className="text-[13px] text-[#6E6E73] mt-1 leading-relaxed">
                          {shootEx.summary}
                        </p>
                      </div>
                      <ul className="space-y-1.5 text-[12.5px] text-[#3A3A3C] leading-relaxed">
                        {shootEx.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3] shrink-0 mt-[7px]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-1 flex items-center gap-2 no-print">
                        <button
                          type="button"
                          onClick={() => openVisualExampleZoom(shootEx)}
                          className="btn-apple-ghost bg-white border border-black/8 flex-1 py-2 text-[12.5px] font-semibold inline-flex items-center justify-center gap-1"
                        >
                          <ZoomIn className="w-3.5 h-3.5" /> 크게 보기
                        </button>
                        <a
                          href={shootEx.imageSrc}
                          download={shootEx.downloadName}
                          className="btn-apple-blue flex-1 py-2 text-[12.5px] font-semibold inline-flex items-center justify-center gap-1"
                        >
                          <Download className="w-3.5 h-3.5" /> 예시 이미지 받기
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {(fileCount > 0 || phase.relatedMessages.length > 0 || phase.relatedLinks.length > 0) && (
                <div className="mt-5 pt-4 border-t border-black/6 flex flex-wrap gap-2 no-print">
                  {fileCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setPopup({ phase, kind: 'templates' })}
                      className="btn-apple-ghost px-3.5 py-2 text-[13px] font-semibold inline-flex items-center gap-1.5"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#8E2438]" />
                      관련 기안·붙임 {fileCount}개 보기
                    </button>
                  )}
                  {phase.relatedMessages.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setPopup({ phase, kind: 'messages' })}
                      className="btn-apple-ghost px-3.5 py-2 text-[13px] font-semibold inline-flex items-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#D9822B]" />
                      그때 보낸 쿨메신저 {phase.relatedMessages.length}건 보기
                    </button>
                  )}
                  {phase.relatedLinks.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setPopup({ phase, kind: 'links' })}
                      className="btn-apple-ghost px-3.5 py-2 text-[13px] font-semibold inline-flex items-center gap-1.5"
                    >
                      <Link2 className="w-3.5 h-3.5 text-[#0071E3]" />
                      사용한 협업 링크 {phase.relatedLinks.length}개 보기
                    </button>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Phase Detail Popup Modal */}
      <dialog
        ref={dialogRef}
        className="phase-popup-dialog"
        aria-labelledby="phase-popup-title"
        onClose={() => setPopup(null)}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        {popup && (
          <div className="flex flex-col max-h-[86vh]">
            <div className="px-6 py-4 bg-white border-b border-black/8 flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[12px] font-semibold text-[#0071E3]">
                  <span>{popup.phase.code} · {popup.phase.period}</span>
                </div>
                <h1 id="phase-popup-title" className="text-[19px] font-bold text-[#1D1D1F] truncate mt-0.5">
                  {popup.kind === 'templates' && `관련 기안·붙임 (${popupBundles.length}세트 · 총 ${totalPopupFiles}개)`}
                  {popup.kind === 'messages' && `그때 보낸 쿨메신저 (${popupMessages.length}건)`}
                  {popup.kind === 'links' && `사용한 협업 링크 (${popupLinks.length}개)`}
                </h1>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const targetRoute: RouteKey =
                      popup.kind === 'templates' ? 'templates' : popup.kind === 'messages' ? 'messages' : 'tools';
                    setPopup(null);
                    onNavigate(targetRoute);
                  }}
                  className="btn-apple-ghost px-3 py-1.5 text-[12.5px] font-semibold hidden sm:inline-flex"
                >
                  전체 메뉴로 이동
                </button>
                <button
                  type="button"
                  onClick={() => setPopup(null)}
                  aria-label="팝업 닫기"
                  className="p-2 rounded-full bg-black/[0.06] hover:bg-black/10 text-[#1D1D1F]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
              {/* 1. Templates Popup grouped by 기안+붙임 Bundle */}
              {popup.kind === 'templates' &&
                popupBundles.map(({ bundle, files }) => (
                  <div key={bundle.id} className="space-y-3">
                    <div className="px-1">
                      <div className="text-[12px] font-bold text-[#0071E3]">{bundle.timing}</div>
                      <h2 className="text-[17px] font-bold text-[#1D1D1F]">{bundle.title}</h2>
                      <p className="text-[13px] text-[#6E6E73]">{bundle.summary}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {files.map((tpl) => (
                        <article key={tpl.id} className="apple-card overflow-hidden flex flex-col justify-between">
                          <div>
                            <button
                              type="button"
                              onClick={() => openFileZoom(tpl)}
                              className="relative w-full aspect-[4/3] bg-[#ECEEF2] border-b border-black/6 overflow-hidden block group"
                            >
                              <img
                                src={`./previews/${encodeURIComponent(tpl.previewImages[0])}`}
                                alt={`${tpl.title} 미리보기`}
                                className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform"
                              />
                              <span
                                className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold shadow-sm ${ROLE_BADGE[tpl.docRole]}`}
                              >
                                {tpl.roleLabel}
                              </span>
                              {tpl.previewImages.length > 1 && (
                                <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-white/90 text-[#1D1D1F] text-[11px] font-bold inline-flex items-center gap-1 shadow-sm">
                                  <Layers className="w-3 h-3 text-[#0071E3]" /> {tpl.previewImages.length}쪽
                                </span>
                              )}
                              <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#1D1D1F]/80 text-white text-[11.5px] font-semibold inline-flex items-center gap-1">
                                <ZoomIn className="w-3 h-3" /> 크게 보기
                              </span>
                            </button>
                            <div className="p-4 space-y-1.5">
                              <div className="flex items-center justify-between text-[11.5px]">
                                <span className="font-semibold text-[#6E6E73]">{tpl.timing}</span>
                                <span className={`font-mono-num font-bold px-2 py-0.5 rounded-full ${EXT_BADGE[tpl.ext]}`}>
                                  {tpl.ext}
                                </span>
                              </div>
                              <h3 className="text-[15px] font-bold text-[#1D1D1F] leading-snug">{tpl.title}</h3>
                              <p className="text-[12.5px] text-[#6E6E73] leading-relaxed">{tpl.editPoints}</p>
                            </div>
                          </div>
                          <div className="px-4 pb-4 flex gap-2">
                            <button
                              type="button"
                              onClick={() => openFileZoom(tpl)}
                              className="btn-apple-ghost flex-1 py-2 text-[12.5px] font-semibold inline-flex items-center justify-center gap-1"
                            >
                              <ZoomIn className="w-3.5 h-3.5" /> 미리보기
                            </button>
                            <a
                              href={`./templates/${encodeURIComponent(tpl.fileName)}`}
                              download={tpl.fileName}
                              className="btn-apple-blue flex-1 py-2 text-[12.5px] font-semibold inline-flex items-center justify-center gap-1"
                            >
                              <Download className="w-3.5 h-3.5" /> 파일 받기
                            </a>
                          </div>
                        </article>
                      ))}

                      {bundle.contextNote && (
                        <aside className="apple-card p-5 space-y-3 bg-[#FAFAFC]">
                          <div>
                            <div className="text-[11.5px] font-bold text-[#0071E3]">{bundle.contextNote.eyebrow}</div>
                            <h3 className="text-[15.5px] font-bold text-[#1D1D1F] mt-1">{bundle.contextNote.title}</h3>
                            <p className="text-[12.5px] text-[#6E6E73] leading-relaxed mt-1">{bundle.contextNote.lead}</p>
                          </div>
                          <div className="space-y-2.5">
                            {bundle.contextNote.sections.map((sec) => (
                              <div key={sec.label} className="rounded-xl bg-white border border-black/6 p-3.5 space-y-1.5">
                                <div className="text-[11px] font-bold text-[#0071E3]">{sec.label}</div>
                                <div className="text-[13.5px] font-bold text-[#1D1D1F]">{sec.heading}</div>
                                <ul className="space-y-1.5 text-[12px] text-[#3A3A3C] leading-relaxed">
                                  {sec.points.map((pt) => (
                                    <li key={pt.lead}>
                                      <strong className="font-semibold text-[#1D1D1F]">{pt.lead}:</strong> {pt.body}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </aside>
                      )}
                    </div>

                    {bundle.visualExample && (
                      <div className="rounded-2xl border border-black/8 bg-[#FAFAFC] p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                        <div className="lg:col-span-7">
                          <button
                            type="button"
                            onClick={() => openVisualExampleZoom(bundle.visualExample!)}
                            className="relative w-full rounded-xl overflow-hidden border border-black/8 bg-white group block text-left"
                            aria-label={`${bundle.visualExample.title} 크게 보기`}
                          >
                            <img
                              src={bundle.visualExample.imageSrc}
                              alt={bundle.visualExample.title}
                              className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.01]"
                            />
                            <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#1D1D1F]/80 text-white text-[11.5px] font-semibold inline-flex items-center gap-1">
                              <ZoomIn className="w-3 h-3" /> 크게 보기
                            </span>
                          </button>
                        </div>
                        <div className="lg:col-span-5 space-y-2.5">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#EEF6FF] text-[#0051A3]">
                            <Bus className="w-3 h-3" />
                            {bundle.visualExample.eyebrow}
                          </span>
                          <h3 className="text-[15.5px] font-bold text-[#1D1D1F] leading-snug">
                            {bundle.visualExample.title}
                          </h3>
                          <p className="text-[12.5px] text-[#6E6E73] leading-relaxed">
                            {bundle.visualExample.summary}
                          </p>
                          <ul className="space-y-1 text-[12px] text-[#3A3A3C] leading-relaxed">
                            {bundle.visualExample.bullets.map((b) => (
                              <li key={b} className="flex items-start gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3] shrink-0 mt-[6px]" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="pt-1 flex gap-2">
                            <button
                              type="button"
                              onClick={() => openVisualExampleZoom(bundle.visualExample!)}
                              className="btn-apple-ghost bg-white border border-black/8 flex-1 py-2 text-[12px] font-semibold inline-flex items-center justify-center gap-1"
                            >
                              <ZoomIn className="w-3.5 h-3.5" /> 크게 보기
                            </button>
                            <a
                              href={bundle.visualExample.imageSrc}
                              download={bundle.visualExample.downloadName}
                              className="btn-apple-blue flex-1 py-2 text-[12px] font-semibold inline-flex items-center justify-center gap-1"
                            >
                              <Download className="w-3.5 h-3.5" /> 예시 이미지 받기
                            </a>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}

              {/* 2. Cool Messenger Popup */}
              {popup.kind === 'messages' && (
                <div className="space-y-5">
                  {popupMessages.map((rec, idx) => (
                    <article key={rec.id} className="apple-card overflow-hidden">
                      <div className="p-4 sm:p-5 pb-3 flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <span className="font-mono-num text-[11.5px] font-bold px-2.5 py-0.5 rounded-full bg-[#1D1D1F] text-white inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> {rec.date}
                          </span>
                          <h3 className="text-[16.5px] font-bold text-[#1D1D1F]">{rec.title}</h3>
                          <p className="text-[13px] text-[#6E6E73] leading-relaxed">{rec.summary}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => openMessageZoom(idx)}
                          className="btn-apple-blue px-3.5 py-1.5 text-[12.5px] font-semibold inline-flex items-center gap-1 shrink-0"
                        >
                          <ZoomIn className="w-3.5 h-3.5" /> 크게 보기
                        </button>
                      </div>
                      <div className="px-4 sm:px-5 pb-4 sm:pb-5">
                        <button
                          type="button"
                          onClick={() => openMessageZoom(idx)}
                          className="w-full rounded-xl overflow-hidden border border-black/10 bg-white block hover:border-[#0071E3] transition-colors"
                        >
                          <img
                            src={`./coolmessenger/${encodeURIComponent(rec.imageFile)}`}
                            alt={`${rec.date} ${rec.title}`}
                            className="w-full h-auto max-h-[520px] object-contain mx-auto bg-white"
                          />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* 3. Collab Links Popup */}
              {popup.kind === 'links' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {popupLinks.map((item) => (
                    <article key={item.id} className="apple-card p-5 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11.5px]">
                          <span className="font-bold text-[#0071E3]">{item.group}</span>
                          <span className="text-[#6E6E73]">{item.timing}</span>
                        </div>
                        <h3 className="text-[15.5px] font-bold text-[#1D1D1F]">{item.title}</h3>
                        <p className="text-[13px] text-[#6E6E73] leading-relaxed">{item.description}</p>
                      </div>
                      <div className="flex gap-2 pt-1">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-apple-blue flex-1 py-2 text-[12.5px] font-semibold inline-flex items-center justify-center gap-1"
                        >
                          열어보기 <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopyLink(item.id, item.url, item.title)}
                          className="btn-apple-ghost px-3 py-2 text-[12.5px] font-semibold inline-flex items-center gap-1"
                        >
                          {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-[#1D8A4E]" /> : <Copy className="w-3.5 h-3.5" />}
                          복사
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>

      <ImageLightbox
        slides={lightboxSlides}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
};
