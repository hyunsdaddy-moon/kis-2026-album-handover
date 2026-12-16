import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, Download } from 'lucide-react';

export interface LightboxSlide {
  src: string;
  title: string;
  subtitle?: string;
  downloadHref?: string;
  downloadName?: string;
}

interface ImageLightboxProps {
  slides: LightboxSlide[];
  index: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  slides,
  index,
  onClose,
  onChangeIndex,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);

  const open = index !== null && slides[index] !== undefined;
  const current = open ? slides[index] : null;
  const hasMultiple = slides.length > 1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Keep active thumbnail visible & scroll main stage to top on page change
  useEffect(() => {
    if (!open || index === null) return;
    thumbRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    if (stageRef.current) stageRef.current.scrollTop = 0;
  }, [open, index]);

  useEffect(() => {
    if (!open || index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === 'ArrowLeft' || e.key === 'ArrowUp') && index > 0) {
        e.preventDefault();
        onChangeIndex(index - 1);
      } else if ((e.key === 'ArrowRight' || e.key === 'ArrowDown') && index < slides.length - 1) {
        e.preventDefault();
        onChangeIndex(index + 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, index, slides.length, onChangeIndex]);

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
      if (pressedOutside && isOutside(e)) onClose();
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-label="이미지 크게 보기"
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="lightbox-dialog"
    >
      {current && index !== null && (
        <div className="flex flex-col h-[90vh] w-full bg-[#1D1D1F] text-white rounded-[22px] overflow-hidden">
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 shrink-0">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono-num text-[12px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-[#E5E5EA]">
                  {index + 1} / {slides.length}
                </span>
                <h2 className="text-[15px] font-semibold text-white truncate">{current.title}</h2>
              </div>
              {current.subtitle && (
                <p className="text-[12.5px] text-[#A1A1A6] truncate mt-0.5">{current.subtitle}</p>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {current.downloadHref && (
                <a
                  href={current.downloadHref}
                  download={current.downloadName}
                  className="btn-apple-blue px-3.5 py-1.5 text-[12.5px] font-semibold inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" /> 다운로드
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="닫기"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Main Area: Left Thumbnail Sidebar + Right Document Stage */}
          <div className="flex-1 flex flex-col-reverse sm:flex-row min-h-0 overflow-hidden">
            {/* Left Thumbnail Sidebar (macOS Preview style) */}
            <aside
              aria-label="페이지 썸네일 목록"
              className="sm:w-[164px] shrink-0 bg-[#18181A] border-t sm:border-t-0 sm:border-r border-white/10 overflow-x-auto sm:overflow-x-hidden sm:overflow-y-auto p-3 flex sm:flex-col gap-3"
            >
              {slides.map((sl, i) => {
                const active = i === index;
                return (
                  <button
                    key={`${sl.src}-${i}`}
                    ref={(el) => { thumbRefs.current[i] = el; }}
                    type="button"
                    onClick={() => onChangeIndex(i)}
                    aria-current={active ? 'page' : undefined}
                    className={`shrink-0 w-[92px] sm:w-full flex flex-col items-center gap-1.5 p-1.5 rounded-xl transition-all ${
                      active
                        ? 'bg-[#0071E3]/25 ring-2 ring-[#2997FF]'
                        : 'hover:bg-white/8 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="w-full aspect-[3/4] rounded-lg overflow-hidden bg-white border border-white/15 shadow-sm">
                      <img
                        src={sl.src}
                        alt={`${i + 1}쪽 썸네일`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <span className={`font-mono-num text-[11.5px] font-semibold ${active ? 'text-white' : 'text-[#A1A1A6]'}`}>
                      {i + 1}쪽
                    </span>
                  </button>
                );
              })}
            </aside>

            {/* Right Main Image Stage */}
            <div
              ref={stageRef}
              className="flex-1 overflow-auto bg-[#111113] flex items-start justify-center p-4 sm:p-6 min-w-0"
            >
              <img
                src={current.src}
                alt={current.title}
                className="max-w-full h-auto rounded-lg shadow-2xl bg-white"
              />
            </div>
          </div>

          {/* Bottom Prev/Next Navigation */}
          {hasMultiple && (
            <div className="flex items-center justify-between px-5 py-3 border-t border-white/10 bg-[#1D1D1F] shrink-0">
              <button
                type="button"
                disabled={index === 0}
                onClick={() => onChangeIndex(index - 1)}
                className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 text-[13px] font-medium inline-flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" /> 이전
              </button>
              <span className="text-[12px] text-[#A1A1A6] hidden sm:inline">
                왼쪽 썸네일 클릭 또는 키보드 ← / → 넘기기 · ESC 닫기
              </span>
              <button
                type="button"
                disabled={index === slides.length - 1}
                onClick={() => onChangeIndex(index + 1)}
                className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 text-[13px] font-medium inline-flex items-center gap-1"
              >
                다음 <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
};
