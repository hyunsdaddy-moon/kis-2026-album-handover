import React, { useState } from 'react';
import { Search, Lock, Menu, X, BookMarked } from 'lucide-react';
import type { RouteKey } from './SearchModal';

interface NavbarProps {
  current: RouteKey;
  onNavigate: (route: RouteKey) => void;
  onOpenSearch: () => void;
  isWebMode: boolean;
}

const NAV_ITEMS: { key: RouteKey; label: string }[] = [
  { key: 'home', label: '홈' },
  { key: 'roadmap', label: '진행 과정' },
  { key: 'playbook', label: '실무 가이드' },
  { key: 'templates', label: '기안·서식' },
  { key: 'messages', label: '쿨메신저' },
  { key: 'tools', label: '협업 링크' },
  { key: 'backup', label: '앨범 백업' },
  { key: 'faq', label: 'FAQ·협업맵' },
];

export const Navbar: React.FC<NavbarProps> = ({
  current,
  onNavigate,
  onOpenSearch,
  isWebMode,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLock = async () => {
    if (!isWebMode) return;
    try {
      await fetch('/__auth/logout', { method: 'POST' });
    } catch {
      // ignore
    }
    window.location.reload();
  };

  return (
    <>
      <header className="apple-nav sticky top-0 z-40 h-12 no-print">
        <div className="max-w-[1200px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              onNavigate('home');
              setMobileOpen(false);
            }}
            className="flex items-center gap-2 text-[#1D1D1F] font-semibold text-[14px] tracking-tight shrink-0"
          >
            <BookMarked className="w-4 h-4 text-[#1D1D1F]" />
            <span>KIS 앨범 인수인계</span>
          </button>

          <nav aria-label="주 메뉴" className="hidden lg:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const active = current === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onNavigate(item.key)}
                  aria-current={active ? 'page' : undefined}
                  className={`px-2.5 py-1.5 rounded-full text-[13px] shrink-0 transition-colors ${
                    active
                      ? 'bg-[#1D1D1F] text-white font-semibold'
                      : 'text-[#1D1D1F]/80 hover:text-[#1D1D1F] hover:bg-black/5 font-medium'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="빠른 검색 (Command K)"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/[0.045] hover:bg-black/[0.08] text-[#1D1D1F] text-[12px] font-medium"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden md:inline">검색</span>
              <kbd className="hidden md:inline font-mono-num text-[11px] text-[#6E6E73]">⌘K</kbd>
            </button>

            {isWebMode && (
              <button
                type="button"
                onClick={handleLock}
                title="비밀번호 잠금 (로그아웃)"
                className="p-1.5 rounded-full hover:bg-black/[0.06] text-[#6E6E73] hover:text-[#1D1D1F]"
              >
                <Lock className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="메뉴 열기"
              className="lg:hidden p-1.5 rounded-full hover:bg-black/[0.06] text-[#1D1D1F]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-12 z-30 bg-[#F5F5F7]/96 backdrop-blur-xl p-6 no-print">
          <nav className="flex flex-col gap-2 max-w-md mx-auto">
            {NAV_ITEMS.map((item) => {
              const active = current === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    onNavigate(item.key);
                    setMobileOpen(false);
                  }}
                  className={`text-left px-4 py-3.5 rounded-2xl text-[18px] font-semibold transition-colors ${
                    active ? 'bg-[#1D1D1F] text-white' : 'bg-white text-[#1D1D1F] hover:bg-black/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
};
