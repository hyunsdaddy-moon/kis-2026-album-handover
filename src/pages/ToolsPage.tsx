import React, { useEffect, useState } from 'react';
import { ExternalLink, Copy, Check, AlertTriangle } from 'lucide-react';
import { COLLAB_LINKS, type LinkGroup } from '../data/tools';

interface ToolsPageProps {
  onCopy: (text: string, label: string) => void;
  focusId?: string;
}

const LINK_GROUPS: LinkGroup[] = [
  '구글 스프레드시트',
  '구글 폼',
  '구글 독스',
  '패들렛',
  '캔바',
  '학교 공식',
];

const GROUP_BADGE: Record<LinkGroup, string> = {
  '구글 스프레드시트': 'bg-[#EDF8F1] text-[#1D8A4E]',
  '구글 폼': 'bg-[#F3E8FF] text-[#6B21A8]',
  '구글 독스': 'bg-[#EEF6FF] text-[#0071E3]',
  '패들렛': 'bg-[#FDF0F2] text-[#8E2438]',
  '캔바': 'bg-[#FFF6EB] text-[#BF4800]',
  '학교 공식': 'bg-black/[0.06] text-[#1D1D1F]',
};

export const ToolsPage: React.FC<ToolsPageProps> = ({ onCopy, focusId }) => {
  const [linkGroupFilter, setLinkGroupFilter] = useState<LinkGroup | '전체'>('전체');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!focusId) return;
    setLinkGroupFilter('전체');
    const t = setTimeout(() => {
      document.getElementById(focusId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
    return () => clearTimeout(t);
  }, [focusId]);

  const handleCopy = (key: string, text: string, label: string) => {
    onCopy(text, label);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((p) => (p === key ? null : p)), 1500);
  };

  const visibleLinks =
    linkGroupFilter === '전체' ? COLLAB_LINKS : COLLAB_LINKS.filter((l) => l.group === linkGroupFilter);

  return (
    <div className="space-y-8 pb-12">
      <div className="pt-4 sm:pt-6">
        <h1 className="text-[32px] sm:text-[40px] font-bold tracking-[-0.03em] leading-[1.18]">
          <span className="text-[#1D1D1F]">2026 협업 링크.</span>{' '}
          <span className="text-[#6E6E73]">실제 사용한 구글시트 · 폼 · 독스 · 패들렛 · 캔바 21종.</span>
        </h1>
      </div>

      <div className="space-y-6">
        <div className="apple-card px-5 py-4 bg-[#FFF6EB] border border-[#BF4800]/18 flex items-start gap-3 text-[13.5px] text-[#7C3100]">
          <AlertTriangle className="w-5 h-5 text-[#BF4800] shrink-0 mt-0.5" />
          <div>
            <strong className="font-bold">원본 수정 금지 · 사본 만들어 사용하기:</strong> 아래 21개 링크는 2026학년도에 실제 사용한 원본입니다.
            구글 스프레드시트·독스·폼은 상단 메뉴 <strong className="underline">파일 → 사본 만들기</strong>로 새 학년도 사본을 복제해서 사용하시고, 캔바·패들렛은 레이아웃을 참고해 새 보드를 생성해 주세요.
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {(['전체', ...LINK_GROUPS] as const).map((g) => {
            const active = linkGroupFilter === g;
            const count = g === '전체' ? COLLAB_LINKS.length : COLLAB_LINKS.filter((l) => l.group === g).length;
            return (
              <button
                key={g}
                type="button"
                onClick={() => setLinkGroupFilter(g)}
                className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold shrink-0 transition-colors ${
                  active ? 'bg-[#0071E3] text-white' : 'bg-white text-[#1D1D1F] hover:bg-black/5 border border-black/6'
                }`}
              >
                {g} ({count})
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleLinks.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className={`apple-card apple-card-hover p-5 flex flex-col justify-between gap-4 scroll-mt-16 ${
                focusId === item.id ? 'ring-2 ring-[#0071E3]' : ''
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[11.5px] font-bold px-2.5 py-0.5 rounded-full ${GROUP_BADGE[item.group]}`}>
                    {item.group}
                  </span>
                  <span className="text-[12px] font-semibold text-[#6E6E73]">{item.timing}</span>
                </div>
                <h3 className="text-[16.5px] font-bold text-[#1D1D1F] leading-snug">{item.title}</h3>
                <p className="text-[13px] text-[#6E6E73] leading-relaxed">{item.description}</p>
                {item.caution && (
                  <div className="text-[12px] font-semibold text-[#D70015] bg-[#FEF2F2] px-3 py-1.5 rounded-xl">
                    ⚠️ {item.caution}
                  </div>
                )}
              </div>

              <div className="pt-2 flex items-center gap-2">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-apple-blue flex-1 py-2 text-[13px] font-semibold inline-flex items-center justify-center gap-1.5"
                >
                  열어보기 <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(item.id, item.url, `"${item.title}" 링크를 복사했습니다.`)}
                  className="btn-apple-ghost px-3 py-2 text-[13px] font-semibold inline-flex items-center gap-1"
                  title="URL 복사"
                >
                  {copiedKey === item.id ? <Check className="w-3.5 h-3.5 text-[#1D8A4E]" /> : <Copy className="w-3.5 h-3.5" />}
                  복사
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
