import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, ArrowRight, FileText, MessageSquare, Link2, HelpCircle, Calendar, BookOpen, HardDrive } from 'lucide-react';
import { ROADMAP_PHASES } from '../data/roadmap';
import { PLAYBOOK_TABS } from '../data/playbook';
import { TEMPLATE_FILES, OFFICIAL_DRAFT_REGISTER, OFFICIAL_NEWSLETTER_REGISTER } from '../data/templates';
import { COOL_MESSENGER_RECORDS } from '../data/coolmessenger';
import { COLLAB_LINKS } from '../data/tools';
import { FAQ_ITEMS } from '../data/faq';

export type RouteKey = 'home' | 'roadmap' | 'playbook' | 'templates' | 'messages' | 'tools' | 'backup' | 'faq';

interface SearchEntry {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  route: RouteKey;
  keywords: string;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: RouteKey, detail?: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ open, onClose, onNavigate }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');

  const entries = useMemo<SearchEntry[]>(() => {
    const list: SearchEntry[] = [];
    ROADMAP_PHASES.forEach((p) => {
      list.push({
        id: p.id,
        category: '2026 진행 과정',
        title: `${p.code} · ${p.title}`,
        subtitle: `${p.period} — ${p.goal}`,
        route: 'roadmap',
        keywords: `${p.period} ${p.title} ${p.goal} ${p.items.map((i) => i.text).join(' ')}`,
      });
    });
    PLAYBOOK_TABS.forEach((t) => {
      list.push({
        id: t.id,
        category: '실무 가이드',
        title: t.shortTitle,
        subtitle: t.subtitle,
        route: 'playbook',
        keywords: `${t.label} ${t.shortTitle} ${t.subtitle} ${t.blocks.map((b) => b.heading + ' ' + b.points.join(' ')).join(' ')}`,
      });
    });
    [...OFFICIAL_DRAFT_REGISTER, ...OFFICIAL_NEWSLETTER_REGISTER].forEach((r) => {
      list.push({
        id: r.regNo,
        category: '기안·서식',
        title: `[${r.regNo}] ${r.title}`,
        subtitle: `2026 문서등록대장 · ${r.date} · ${r.department} · ${r.pages}쪽 (${r.setLabel})`,
        route: 'templates',
        keywords: `문서등록대장 기안 목록 등록번호 ${r.regNo} ${r.date} ${r.department} ${r.folder ?? '가정통신문'} ${r.title} ${r.setLabel}`,
      });
    });
    TEMPLATE_FILES.forEach((f) => {
      list.push({
        id: f.id,
        category: '기안·서식',
        title: f.title,
        subtitle: `${f.timing} · ${f.ext} — ${f.editPoints}`,
        route: 'templates',
        keywords: `${f.category} ${f.title} ${f.fileName} ${f.editPoints} ${f.description}`,
      });
    });
    COOL_MESSENGER_RECORDS.forEach((c) => {
      list.push({
        id: c.id,
        category: '쿨메신저 기록',
        title: `[${c.date}] ${c.title}`,
        subtitle: c.summary,
        route: 'messages',
        keywords: `${c.date} ${c.monthGroup} ${c.phase} ${c.title} ${c.summary}`,
      });
    });
    COLLAB_LINKS.forEach((l) => {
      list.push({
        id: l.id,
        category: '2026 협업 링크',
        title: l.title,
        subtitle: `${l.group} · ${l.timing} — ${l.description}`,
        route: 'tools',
        keywords: `${l.group} ${l.timing} ${l.title} ${l.description}`,
      });
    });
    list.push({
      id: 'drive-backup',
      category: '앨범 백업',
      title: '학교 공유 드라이브 — 2025·2026 최종 앨범 PDF & 6·9·12학년 원본 사진 백업',
      subtitle: '졸업앨범(G12, G9, G6, K) > -- 2026 앨범 BackUp 바로가기 및 위치 안내',
      route: 'backup',
      keywords: '공유드라이브 공유 드라이브 구글드라이브 백업 backup 2025 앨범PDF 2026 앨범PDF 6학년 9학년 12학년 원본 사진 전체 백업',
    });
    list.push({
      id: 'grade-roles-2026',
      category: 'FAQ',
      title: '2026 주무부서(중등 9학년부) · 학년별 부장/담당자 및 역할 구분표',
      subtitle: '9학년부(김병관·문종배) · 유치원 사랑반(권수연) · 6학년(박진성·이한영) · 12학년(유종현·유리라)',
      route: 'faq',
      keywords: '주무부서 9학년부 사랑반 유치원 6학년 12학년 부장 담당자 역할 구분 비교표 김병관 문종배 권수연 박진성 이한영 유종현 유리라',
    });
    list.push({
      id: 'kakao-collab-rule',
      category: 'FAQ',
      title: '앨범 전용 단체 카카오톡방 투명 소통 · 협업 원칙',
      subtitle: '부장·담당자·앨범 사장님이 한곳에서 투명하게 소통 → 오해 방지 및 혼선을 유발시킬 수 있는 개별 부탁 해소',
      route: 'faq',
      keywords: '카카오톡 단톡방 단체 카카오톡방 소통 원칙 협업 원칙 개별 부탁 오해 방지 프라이버시 투명 소통 오류 해결',
    });
    FAQ_ITEMS.forEach((q) => {
      list.push({
        id: q.id,
        category: 'FAQ',
        title: q.question,
        subtitle: q.answer.slice(0, 80) + '...',
        route: 'faq',
        keywords: `${q.category} ${q.question} ${q.answer} ${q.tip ?? ''}`,
      });
    });
    return list;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 10);
    return entries.filter((e) => (e.title + ' ' + e.subtitle + ' ' + e.keywords).toLowerCase().includes(q)).slice(0, 20);
  }, [entries, query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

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

  const iconFor = (cat: string) => {
    switch (cat) {
      case '2026 진행 과정': return <Calendar className="w-4 h-4 text-[#0071E3]" />;
      case '실무 가이드': return <BookOpen className="w-4 h-4 text-[#2E7D4F]" />;
      case '기안·서식': return <FileText className="w-4 h-4 text-[#8E2438]" />;
      case '쿨메신저 기록': return <MessageSquare className="w-4 h-4 text-[#D9822B]" />;
      case '2026 협업 링크': return <Link2 className="w-4 h-4 text-[#0071E3]" />;
      case '앨범 백업': return <HardDrive className="w-4 h-4 text-[#1D8A4E]" />;
      default: return <HelpCircle className="w-4 h-4 text-[#6E6E73]" />;
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="spotlight-dialog"
      aria-label="전체 콘텐츠 빠른 검색"
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="flex flex-col max-h-[78vh]">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-black/8">
          <Search className="w-5 h-5 text-[#6E6E73] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="스쿨뱅킹, 편입생, 사양서, 캔바, 패들렛, 쿨메신저 검색..."
            className="w-full bg-transparent text-[16px] text-[#1D1D1F] placeholder-[#86868B] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="검색 창 닫기"
            className="p-1.5 rounded-full hover:bg-black/6 text-[#6E6E73]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-3 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-[#6E6E73] text-sm">
              "{query}"에 해당하는 항목이 없습니다. 다른 키워드(예: 입찰, 편입생, 캔바, 검수)를 입력해 보세요.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={`${item.route}-${item.id}`}
                type="button"
                onClick={() => {
                  onNavigate(item.route, item.id);
                  onClose();
                }}
                className="w-full text-left flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl hover:bg-[#0071E3]/8 transition-colors group"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="mt-0.5 shrink-0">{iconFor(item.category)}</div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-black/5 text-[#6E6E73]">
                        {item.category}
                      </span>
                      <span className="text-[14px] font-semibold text-[#1D1D1F] truncate">{item.title}</span>
                    </div>
                    <p className="text-[12.5px] text-[#6E6E73] truncate mt-0.5">{item.subtitle}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#86868B] group-hover:text-[#0071E3] shrink-0" />
              </button>
            ))
          )}
        </div>

        <div className="px-5 py-2.5 bg-black/[0.025] border-t border-black/6 flex items-center justify-between text-[12px] text-[#6E6E73]">
          <span>진행 과정 · 실무가이드 · 기안·붙임 38개 · 쿨메신저 23건 · 링크 21종 · 앨범 백업 · FAQ</span>
          <span className="font-mono-num">ESC 닫기</span>
        </div>
      </div>
    </dialog>
  );
};
