import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { SearchModal, type RouteKey } from './components/SearchModal';
import { HomePage } from './pages/HomePage';
import { RoadmapPage } from './pages/RoadmapPage';
import { PlaybookPage } from './pages/PlaybookPage';
import { TemplatesPage } from './pages/TemplatesPage';
import { MessagesPage } from './pages/MessagesPage';
import { ToolsPage } from './pages/ToolsPage';
import { BackupPage } from './pages/BackupPage';
import { FaqPage } from './pages/FaqPage';

const parseHashRoute = (): RouteKey => {
  const clean = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  const valid: RouteKey[] = ['home', 'roadmap', 'playbook', 'templates', 'messages', 'tools', 'backup', 'faq'];
  return valid.includes(clean as RouteKey) ? (clean as RouteKey) : 'home';
};

export const App: React.FC = () => {
  const [route, setRoute] = useState<RouteKey>(parseHashRoute);
  const [routeDetail, setRouteDetail] = useState<string | undefined>(undefined);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const isWebMode =
    typeof window !== 'undefined' &&
    window.location.protocol.startsWith('http') &&
    !window.location.hostname.endsWith('github.io') &&
    window.location.hostname !== 'localhost';

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg((prev) => (prev === msg ? null : prev)), 2400);
  }, []);

  const handleCopy = useCallback(
    async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(label);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(label);
      }
    },
    [showToast]
  );

  useEffect(() => {
    const onHash = () => setRoute(parseHashRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navigate = useCallback((next: RouteKey, detail?: string) => {
    setRoute(next);
    setRouteDetail(detail);
    const targetHash = next === 'home' ? '#/' : `#/${next}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    if (!detail) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7] text-[#1D1D1F]">
      <Navbar
        current={route}
        onNavigate={(r) => navigate(r)}
        onOpenSearch={() => setSearchOpen(true)}
        isWebMode={isWebMode}
      />

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {route === 'home' && <HomePage onNavigate={navigate} />}
        {route === 'roadmap' && <RoadmapPage onNavigate={navigate} onCopy={handleCopy} focusPhaseId={routeDetail} />}
        {route === 'playbook' && <PlaybookPage key={routeDetail ?? 'default'} initialTabId={routeDetail} />}
        {route === 'templates' && (
          <TemplatesPage key={routeDetail ?? 'default'} initialCategory={routeDetail} onNavigate={navigate} />
        )}
        {route === 'messages' && <MessagesPage onCopy={handleCopy} focusId={routeDetail} />}
        {route === 'tools' && <ToolsPage onCopy={handleCopy} focusId={routeDetail} />}
        {route === 'backup' && <BackupPage onCopy={handleCopy} />}
        {route === 'faq' && <FaqPage focusId={routeDetail} />}
      </main>

      <footer className="border-t border-black/8 bg-[#F5F5F7] py-8 mt-8 no-print">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12.5px] text-[#6E6E73]">
          <div>
            <strong className="text-[#1D1D1F]">2026 호치민시한국국제학교(KIS) 졸업앨범 인수인계서</strong> · 다음 담당자님을 위한 기록
          </div>
          <div>교직원 전용 · 검색엔진 차단(noindex)</div>
        </div>
      </footer>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={navigate} />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#1D1D1F] text-white text-[13.5px] font-semibold shadow-xl flex items-center gap-2 no-print"
        >
          <CheckCircle2 className="w-4 h-4 text-[#30D158]" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};

export default App;
