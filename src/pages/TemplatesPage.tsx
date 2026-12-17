import React, { useEffect, useMemo, useState } from 'react';
import { Download, ChevronDown, ChevronUp, ShieldCheck, ZoomIn, Layers, BookOpen, Bus, FileSpreadsheet } from 'lucide-react';
import {
  DOCUMENT_BUNDLES,
  OFFICIAL_DRAFT_REGISTER,
  OFFICIAL_NEWSLETTER_REGISTER,
  TEMPLATE_FILES,
  type DocRole,
  type TemplateCategory,
  type TemplateFile,
} from '../data/templates';
import { ImageLightbox, type LightboxSlide } from '../components/ImageLightbox';
import type { RouteKey } from '../components/SearchModal';

interface TemplatesPageProps {
  initialCategory?: string;
  onNavigate: (route: RouteKey, detail?: string) => void;
}

const CATEGORIES: TemplateCategory[] = [
  '전체',
  '학운위·계획',
  '가정통신문',
  '위원회',
  '입찰·평가',
  '촬영·검수',
  '징수·마무리',
];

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

export const TemplatesPage: React.FC<TemplatesPageProps> = ({ initialCategory, onNavigate }) => {
  const validCat = CATEGORIES.includes(initialCategory as TemplateCategory)
    ? (initialCategory as TemplateCategory)
    : '전체';
  const [category, setCategory] = useState<TemplateCategory>(validCat);
  const [showRegister, setShowRegister] = useState(true);
  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const focusedBundleId = useMemo(() => {
    if (!initialCategory || CATEGORIES.includes(initialCategory as TemplateCategory)) return null;
    if (DOCUMENT_BUNDLES.some((b) => b.id === initialCategory)) return initialCategory;
    const tplMatch = TEMPLATE_FILES.find((f) => f.id === initialCategory);
    if (tplMatch) return tplMatch.bundleId;
    const regMatch = [...OFFICIAL_DRAFT_REGISTER, ...OFFICIAL_NEWSLETTER_REGISTER].find(
      (r) => r.regNo === initialCategory
    );
    return regMatch ? regMatch.bundleId : null;
  }, [initialCategory]);

  useEffect(() => {
    if (!focusedBundleId) return;
    const t = setTimeout(() => {
      document.getElementById(focusedBundleId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => clearTimeout(t);
  }, [focusedBundleId]);

  const jumpToBundle = (bundleId: string) => {
    setCategory('전체');
    setTimeout(() => {
      document.getElementById(bundleId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  const visibleBundles = useMemo(
    () => (category === '전체' ? DOCUMENT_BUNDLES : DOCUMENT_BUNDLES.filter((b) => b.category === category)),
    [category]
  );

  const openFilePreview = (tpl: TemplateFile) => {
    const slides: LightboxSlide[] = tpl.previewImages.map((img, i) => ({
      src: `./previews/${encodeURIComponent(img)}`,
      title: `${tpl.title} (${i + 1} / ${tpl.previewImages.length}쪽)`,
      subtitle: `${tpl.roleLabel} · ${tpl.timing} · ${tpl.editPoints}`,
      downloadHref: `./templates/${encodeURIComponent(tpl.fileName)}`,
      downloadName: tpl.fileName,
    }));
    setLightboxSlides(slides);
    setLightboxIdx(0);
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="pt-4 sm:pt-6">
        <h1 className="text-[32px] sm:text-[40px] font-bold tracking-[-0.03em] leading-[1.18]">
          <span className="text-[#1D1D1F]">기안·서식 보관함.</span>{' '}
          <span className="text-[#6E6E73]">13개 기안·붙임 세트(총 38개 파일)를 미리보고 바로 받으세요.</span>
        </h1>
      </div>

      {/* Info Banner */}
      <div className="apple-card px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#1D8A4E] shrink-0 mt-0.5" />
          <div className="text-[13.5px] text-[#3A3A3C] leading-relaxed">
            <strong className="text-[#1D1D1F]">2026년 실제 기안문 + 붙임 기록:</strong> 각 기안문마다 실제 첨부된 붙임 파일(HWP·HWPX·PDF·XLSX)을 한 세트로 묶었습니다. 여러 쪽 문서는 미리보기에서 화살표로 넘겨볼 수 있으며,{' '}
            <strong className="text-[#BF4800]">입찰·계약·단가·징수·품의 등 돈과 관련된 서식은 반드시 해당 연도 행정실 담당자에게 사전 확인</strong> 후 사용하세요.
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('playbook', 'review')}
          className="btn-apple-ghost px-3.5 py-2 text-[13px] font-semibold inline-flex items-center gap-1.5 shrink-0"
        >
          <Download className="w-4 h-4" /> 검수 체크리스트 받기
        </button>
      </div>

      {/* 2026 Official Document Register Table (내부결재 9건 + 가정통신문 3건) */}
      <section className="apple-card p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[12px] font-bold px-2.5 py-0.5 rounded-full bg-[#EEF6FF] text-[#0051A3] mb-1.5">
              <FileSpreadsheet className="w-3.5 h-3.5" /> 2026 문서등록대장 실제 기록
            </div>
            <h2 className="text-[19px] font-bold text-[#1D1D1F] tracking-[-0.015em]">
              2026학년도 졸업앨범 기안 · 가정통신문 등록 목록 (총 13건)
            </h2>
            <p className="text-[13px] text-[#6E6E73] mt-0.5">
              문서등록대장 중 졸업앨범 담당자(중등9학년부)가 실제 상신한 <strong className="text-[#1D1D1F]">내부결재 10건</strong>(2025학년도 말 학운위 기안 포함)과 <strong className="text-[#1D1D1F]">가정통신문 3건</strong>입니다. 오른쪽 세트 버튼을 누르면 해당 서식으로 바로 이동합니다.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowRegister((v) => !v)}
            className="btn-apple-ghost px-3 py-1.5 text-[12.5px] font-semibold inline-flex items-center gap-1 shrink-0 self-start sm:self-center"
          >
            {showRegister ? <>목록 접기 <ChevronUp className="w-4 h-4" /></> : <>목록 펼치기 <ChevronDown className="w-4 h-4" /></>}
          </button>
        </div>

        {showRegister && (
          <div className="space-y-6">
            {/* 1. 문서등록대장(내부결재) 9건 */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-[14.5px] font-bold text-[#1D1D1F]">
                  1. 문서등록대장 · 내부결재 (10건)
                </h3>
                <span className="text-[12px] text-[#6E6E73]">담당부서: 중등9학년부 · 문서철: 일과운영관리</span>
              </div>
              <div className="table-scroll-region" tabIndex={0} role="region" aria-label="2026 문서등록대장 내부결재 목록">
                <table className="w-full text-left border-collapse text-[13.5px] min-w-[740px]">
                  <thead>
                    <tr className="border-b border-black/10 text-[#6E6E73] text-[12.5px]">
                      <th className="py-2.5 px-2.5 w-10">순</th>
                      <th className="py-2.5 px-2.5 w-44">등록번호</th>
                      <th className="py-2.5 px-2.5 w-28">등록일자</th>
                      <th className="py-2.5 px-2.5 w-28">문서철</th>
                      <th className="py-2.5 px-2.5">기안 제목</th>
                      <th className="py-2.5 px-2.5 w-14 text-center">쪽수</th>
                      <th className="py-2.5 px-2.5 w-24 text-right">서식 이동</th>
                    </tr>
                  </thead>
                  <tbody>
                    {OFFICIAL_DRAFT_REGISTER.map((row) => (
                      <tr key={row.regNo} className="border-b border-black/6 hover:bg-black/[0.015]">
                        <td className="py-2.5 px-2.5 font-mono-num text-[#6E6E73]">{String(row.order).padStart(2, '0')}</td>
                        <td className="py-2.5 px-2.5 font-mono-num text-[12.5px] font-semibold text-[#0051A3]">{row.regNo}</td>
                        <td className="py-2.5 px-2.5 font-mono-num text-[#3A3A3C]">{row.date}</td>
                        <td className="py-2.5 px-2.5 text-[#6E6E73]">{row.folder}</td>
                        <td className="py-2.5 px-2.5 font-semibold text-[#1D1D1F]">
                          <div>{row.title}</div>
                          {row.note && (
                            <div className="text-[11.5px] font-medium text-[#BF4800] mt-0.5">
                              ※ {row.note}
                            </div>
                          )}
                        </td>
                        <td className="py-2.5 px-2.5 text-center font-mono-num text-[#6E6E73]">{row.pages}쪽</td>
                        <td className="py-2.5 px-2.5 text-right">
                          <button
                            type="button"
                            onClick={() => jumpToBundle(row.bundleId)}
                            className="px-2.5 py-1 rounded-full bg-black/[0.05] hover:bg-[#1D1D1F] hover:text-white text-[11.5px] font-bold text-[#1D1D1F] transition-colors"
                          >
                            {row.setLabel}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 2. 가정통신문 등록대장 3건 */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-[14.5px] font-bold text-[#1D1D1F]">
                  2. 가정통신문 등록대장 (3건)
                </h3>
                <span className="text-[12px] text-[#6E6E73]">내부결재 후 가정통신문 공유대장 등록분</span>
              </div>
              <div className="table-scroll-region" tabIndex={0} role="region" aria-label="2026 가정통신문 등록대장 목록">
                <table className="w-full text-left border-collapse text-[13.5px] min-w-[680px]">
                  <thead>
                    <tr className="border-b border-black/10 text-[#6E6E73] text-[12.5px]">
                      <th className="py-2.5 px-2.5 w-10">순</th>
                      <th className="py-2.5 px-2.5 w-44">등록번호</th>
                      <th className="py-2.5 px-2.5 w-28">등록일자</th>
                      <th className="py-2.5 px-2.5 w-28">담당부서</th>
                      <th className="py-2.5 px-2.5">가정통신문 제목</th>
                      <th className="py-2.5 px-2.5 w-14 text-center">쪽수</th>
                      <th className="py-2.5 px-2.5 w-24 text-right">서식 이동</th>
                    </tr>
                  </thead>
                  <tbody>
                    {OFFICIAL_NEWSLETTER_REGISTER.map((row) => (
                      <tr key={row.regNo} className="border-b border-black/6 hover:bg-black/[0.015]">
                        <td className="py-2.5 px-2.5 font-mono-num text-[#6E6E73]">{String(row.order).padStart(2, '0')}</td>
                        <td className="py-2.5 px-2.5 font-mono-num text-[12.5px] font-semibold text-[#1D8A4E]">{row.regNo}</td>
                        <td className="py-2.5 px-2.5 font-mono-num text-[#3A3A3C]">{row.date}</td>
                        <td className="py-2.5 px-2.5 text-[#6E6E73]">{row.department}</td>
                        <td className="py-2.5 px-2.5 font-semibold text-[#1D1D1F]">
                          <div>{row.title}</div>
                          {row.note && (
                            <div className="text-[11.5px] font-medium text-[#BF4800] mt-0.5">
                              ※ {row.note}
                            </div>
                          )}
                        </td>
                        <td className="py-2.5 px-2.5 text-center font-mono-num text-[#6E6E73]">{row.pages}쪽</td>
                        <td className="py-2.5 px-2.5 text-right">
                          <button
                            type="button"
                            onClick={() => jumpToBundle(row.bundleId)}
                            className="px-2.5 py-1 rounded-full bg-black/[0.05] hover:bg-[#1D1D1F] hover:text-white text-[11.5px] font-bold text-[#1D1D1F] transition-colors"
                          >
                            {row.setLabel}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="text-[12.5px] text-[#6E6E73] bg-[#F5F5F7] rounded-xl px-4 py-2.5 leading-relaxed">
              ※ 위 표는 문서등록대장(내부결재·가정통신문) 기준 실제 등록 기록입니다. 01번(<span className="font-mono-num font-semibold text-[#1D1D1F]">KISHCMC-중등-2025-488</span>)은 2026학년도 학기 시작 전인 <strong className="text-[#1D1D1F]">2026.01.21.</strong>에 먼저 기안한 문서이며, 새 학기 개시 이후 등록대장 담당자가 학기 이후 날짜(<strong className="text-[#1D1D1F]">2026.03.02.</strong>)로 등록대장을 옮겨 정리해 두었습니다. 학교보관용 품의·최종 검수조서는 <button type="button" onClick={() => jumpToBundle('bundle-11')} className="underline font-semibold text-[#0071E3]">SET 11</button>·<button type="button" onClick={() => jumpToBundle('bundle-12')} className="underline font-semibold text-[#0071E3]">SET 12</button>에서 바로 확인하실 수 있습니다.
            </p>
          </div>
        )}
      </section>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="서식 카테고리">
        {CATEGORIES.map((cat) => {
          const active = cat === category;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-[13.5px] font-semibold shrink-0 transition-colors ${
                active ? 'bg-[#1D1D1F] text-white' : 'bg-white text-[#1D1D1F] hover:bg-black/5 border border-black/6'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* 13 Document Bundles (기안문 + 붙임 세트) */}
      <div className="space-y-8">
        {visibleBundles.map((bundle) => {
          const files = TEMPLATE_FILES.filter((f) => f.bundleId === bundle.id);
          return (
            <section
              key={bundle.id}
              id={bundle.id}
              className={`apple-card p-6 sm:p-7 space-y-5 scroll-mt-16 ${
                focusedBundleId === bundle.id ? 'ring-2 ring-[#0071E3]' : ''
              }`}
            >
              <div className="pb-4 border-b border-black/6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="font-mono-num text-[14.5px] font-bold px-3.5 py-1 rounded-full bg-[#1D1D1F] text-white">
                      {bundle.timing}
                    </span>
                    <span className="font-mono-num text-[11.5px] font-bold px-2.5 py-0.5 rounded-full bg-black/[0.06] text-[#6E6E73]">
                      SET {String(bundle.order).padStart(2, '0')}
                    </span>
                    <span className="text-[12.5px] font-semibold text-[#6E6E73]">· {bundle.category}</span>
                  </div>
                  <h2 className="text-[19px] sm:text-[21px] font-bold text-[#1D1D1F] tracking-[-0.02em]">
                    {bundle.title}
                  </h2>
                  <p className="text-[13.5px] text-[#6E6E73] mt-1">{bundle.summary}</p>
                </div>
                <span className="text-[12.5px] font-semibold text-[#6E6E73] shrink-0 self-start sm:self-center">
                  총 {files.length}개 파일
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {files.map((tpl) => (
                  <article
                    key={tpl.id}
                    className="rounded-2xl border border-black/8 bg-[#FAFAFC] overflow-hidden flex flex-col justify-between hover:border-[#0071E3]/40 transition-colors"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => openFilePreview(tpl)}
                        className="relative w-full aspect-[4/3] bg-[#ECEEF2] overflow-hidden border-b border-black/6 group block text-left"
                        aria-label={`${tpl.title} 미리보기 크게 보기`}
                      >
                        <img
                          src={`./previews/${encodeURIComponent(tpl.previewImages[0])}`}
                          alt={`${tpl.title} 미리보기`}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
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
                        <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#1D1D1F]/80 backdrop-blur-md text-white text-[11.5px] font-semibold inline-flex items-center gap-1">
                          <ZoomIn className="w-3 h-3" /> 미리보기
                        </span>
                      </button>

                      <div className="p-4 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11.5px] font-semibold text-[#6E6E73]">{tpl.timing}</span>
                          <span className={`font-mono-num text-[11px] font-bold px-2 py-0.5 rounded-full ${EXT_BADGE[tpl.ext]}`}>
                            {tpl.ext}
                          </span>
                        </div>
                        <h3 className="text-[15.5px] font-bold text-[#1D1D1F] leading-snug">{tpl.title}</h3>
                        <p className="text-[12.5px] text-[#6E6E73] leading-relaxed">{tpl.description}</p>
                        <div className="p-2.5 rounded-xl bg-white border border-black/6 text-[12px] text-[#3A3A3C] leading-snug">
                          <span className="font-bold text-[#BF4800]">참고: </span>
                          {tpl.editPoints}
                        </div>
                      </div>
                    </div>

                    <div className="px-4 pb-4 pt-1 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openFilePreview(tpl)}
                        className="btn-apple-ghost bg-white border border-black/8 flex-1 py-2 text-[12.5px] font-semibold inline-flex items-center justify-center gap-1"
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
                  <aside className="md:col-span-1 lg:col-span-2 rounded-2xl border border-black/8 bg-[#FAFAFC] p-5 sm:p-6 flex flex-col justify-between gap-4">
                    <div className="space-y-4">
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-[12px] font-bold px-3 py-1 rounded-full bg-[#EEF6FF] text-[#0051A3]">
                          <BookOpen className="w-3.5 h-3.5" />
                          {bundle.contextNote.eyebrow}
                        </span>
                        <h3 className="text-[18px] sm:text-[19px] font-bold text-[#1D1D1F] tracking-[-0.02em] mt-2.5">
                          {bundle.contextNote.title}
                        </h3>
                        <p className="text-[13.5px] text-[#6E6E73] leading-relaxed mt-1">
                          {bundle.contextNote.lead}
                        </p>
                      </div>

                      <div className="space-y-3">
                        {bundle.contextNote.sections.map((sec) => (
                          <div
                            key={sec.label}
                            className="rounded-xl bg-white border border-black/6 p-4 space-y-2.5"
                          >
                            <div>
                              <div className="text-[11.5px] font-bold text-[#0071E3] tracking-tight">
                                {sec.label}
                              </div>
                              <h4 className="text-[14.5px] font-bold text-[#1D1D1F] mt-0.5">
                                {sec.heading}
                              </h4>
                            </div>
                            <ul className="space-y-2 text-[13px] text-[#3A3A3C] leading-relaxed">
                              {sec.points.map((pt) => (
                                <li key={pt.lead} className="flex items-start gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3] shrink-0 mt-[8px]" />
                                  <span>
                                    <strong className="font-semibold text-[#1D1D1F]">{pt.lead}:</strong>{' '}
                                    {pt.body}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>

                    {bundle.contextNote.pageGuide && bundle.contextNote.pageGuide.length > 0 && (
                      <div className="pt-3 border-t border-black/6">
                        <div className="text-[11.5px] font-bold text-[#6E6E73] mb-2">
                          문서 3쪽 구성 한눈에 보기
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {bundle.contextNote.pageGuide.map((pg) => (
                            <div
                              key={pg.page}
                              className="rounded-xl bg-white border border-black/6 px-3 py-2 text-[12px] text-[#3A3A3C] leading-snug"
                            >
                              <span className="font-mono-num font-bold text-[#0071E3] mr-1.5">
                                {pg.page}
                              </span>
                              <span>{pg.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </aside>
                )}
              </div>

              {bundle.visualExample && (
                <div className="rounded-2xl border border-black/8 bg-[#FAFAFC] p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                  <div className="lg:col-span-7">
                    <button
                      type="button"
                      onClick={() => {
                        const ex = bundle.visualExample!;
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
                      }}
                      className="relative w-full rounded-xl overflow-hidden border border-black/8 bg-white group block text-left"
                      aria-label={`${bundle.visualExample.title} 크게 보기`}
                    >
                      <img
                        src={bundle.visualExample.imageSrc}
                        alt={bundle.visualExample.title}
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
                        {bundle.visualExample.eyebrow}
                      </span>
                      <h3 className="text-[17px] font-bold text-[#1D1D1F] mt-2 leading-snug">
                        {bundle.visualExample.title}
                      </h3>
                      <p className="text-[13px] text-[#6E6E73] mt-1 leading-relaxed">
                        {bundle.visualExample.summary}
                      </p>
                    </div>

                    <ul className="space-y-1.5 text-[12.5px] text-[#3A3A3C] leading-relaxed">
                      {bundle.visualExample.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3] shrink-0 mt-[7px]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-1 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const ex = bundle.visualExample!;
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
                        }}
                        className="btn-apple-ghost bg-white border border-black/8 flex-1 py-2 text-[12.5px] font-semibold inline-flex items-center justify-center gap-1"
                      >
                        <ZoomIn className="w-3.5 h-3.5" /> 크게 보기
                      </button>
                      <a
                        href={bundle.visualExample.imageSrc}
                        download={bundle.visualExample.downloadName}
                        className="btn-apple-blue flex-1 py-2 text-[12.5px] font-semibold inline-flex items-center justify-center gap-1"
                      >
                        <Download className="w-3.5 h-3.5" /> 예시 이미지 받기
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>

      <ImageLightbox
        slides={lightboxSlides}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
};
