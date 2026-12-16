import React, { useState } from 'react';
import {
  HardDrive,
  ExternalLink,
  Copy,
  Check,
  FolderOpen,
  FileText,
  Images,
  ShieldAlert,
  ZoomIn,
  ChevronRight,
  Info,
} from 'lucide-react';
import { ImageLightbox, type LightboxSlide } from '../components/ImageLightbox';

interface BackupPageProps {
  onCopy: (text: string, label: string) => void;
}

const DRIVE_BACKUP_URL = 'https://drive.google.com/drive/u/0/folders/1Ijd9qnCbsfNEnno9h8ReYoShuN6SiNwQ';

const BACKUP_FOLDERS = [
  {
    name: '2025 앨범PDF',
    badge: '2025 완성본',
    badgeStyle: 'bg-black/[0.06] text-[#3A3A3C]',
    icon: <FileText className="w-5 h-5 text-[#8E2438]" />,
    summary: '2025학년도 최종 졸업앨범 PDF 파일이 보관되어 있습니다.',
    uses: [
      '전년도(2025) 학교급별 페이지 구성·레이아웃 참고',
      '학교 연혁 사진이나 교가·표지 디자인 변천 비교용',
    ],
  },
  {
    name: '2026 앨범PDF',
    badge: '2026 최종본',
    badgeStyle: 'bg-[#EEF6FF] text-[#0051A3]',
    icon: <FileText className="w-5 h-5 text-[#0071E3]" />,
    summary: '2026학년도 전 과정 외주 제작으로 완성된 최종 졸업앨범 PDF입니다.',
    uses: [
      '2027년 업체 미팅·사양 협의 시 가장 좋은 실물 참고 기준',
      '교장·교감 인사말씀, 교직원 페이지 구성, 학년별 면수 확인',
    ],
  },
  {
    name: 'BackUp_6_9_12학년 원본 사진 전체 백업',
    badge: '원본 사진 일체',
    badgeStyle: 'bg-[#EDF8F1] text-[#1D8A4E]',
    icon: <Images className="w-5 h-5 text-[#2E7D4F]" />,
    summary: '2026학년도 6학년·9학년·12학년 촬영 원본 사진 전체가 백업되어 있습니다.',
    uses: [
      '업체 납품 후 촬영 원본 파일을 학교 공식 저장소에 안전 보관',
      '향후 학교 홍보·연혁 정리·학생/교사 요청 시 고해상도 원본 확인',
    ],
  },
];

const GUIDE_SLIDES: LightboxSlide[] = [
  {
    src: './previews/drive_backup_step1.png',
    title: 'STEP 01 · 공유 드라이브에서 [-- 2026 앨범 BackUp] 찾기',
    subtitle: 'Google 드라이브 → 왼쪽 [공유 드라이브] → 졸업앨범(G12, G9, G6, K) → -- 2026 앨범 BackUp',
    downloadHref: './previews/drive_backup_step1.png',
    downloadName: '공유드라이브_위치안내_1단계.png',
  },
  {
    src: './previews/drive_backup_step2.png',
    title: 'STEP 02 · 2025·2026 앨범 PDF 및 6·9·12학년 원본 사진 백업 폴더 확인',
    subtitle: '2025 앨범PDF · 2026 앨범PDF · BackUp_6_9_12학년 원본 사진 전체 백업',
    downloadHref: './previews/drive_backup_step2.png',
    downloadName: '공유드라이브_위치안내_2단계.png',
  },
];

export const BackupPage: React.FC<BackupPageProps> = ({ onCopy }) => {
  const [copied, setCopied] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const handleCopy = () => {
    onCopy(DRIVE_BACKUP_URL, '학교 공유 드라이브 백업 폴더 링크를 복사했습니다.');
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="pt-4 sm:pt-6">
        <h1 className="text-[32px] sm:text-[40px] font-bold tracking-[-0.03em] leading-[1.18]">
          <span className="text-[#1D1D1F]">앨범 백업 자료실.</span>{' '}
          <span className="text-[#6E6E73]">2025·2026 최종 앨범 PDF와 6·9·12학년 원본 사진 보관 위치.</span>
        </h1>
      </div>

      {/* Direct Access Hero Card */}
      <section className="apple-card p-6 sm:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-1.5 text-[12px] font-bold px-3 py-1 rounded-full bg-[#EEF6FF] text-[#0051A3]">
              <HardDrive className="w-3.5 h-3.5" />
              학교 공식 Google 공유 드라이브
            </div>
            <h2 className="text-[21px] sm:text-[24px] font-bold text-[#1D1D1F] tracking-[-0.02em]">
              -- 2026 앨범 BackUp 폴더 바로가기
            </h2>
            <div className="flex flex-wrap items-center gap-1.5 text-[13.5px] font-semibold text-[#3A3A3C]">
              <span className="px-2.5 py-1 rounded-lg bg-[#F5F5F7]">공유 드라이브</span>
              <ChevronRight className="w-4 h-4 text-[#86868B]" />
              <span className="px-2.5 py-1 rounded-lg bg-[#F5F5F7]">졸업앨범(G12, G9, G6, K)</span>
              <ChevronRight className="w-4 h-4 text-[#86868B]" />
              <span className="px-2.5 py-1 rounded-lg bg-[#EEF6FF] text-[#0051A3]">-- 2026 앨범 BackUp</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0 no-print">
            <a
              href={DRIVE_BACKUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-apple-blue px-5 py-2.5 text-[14px] font-semibold inline-flex items-center gap-1.5"
            >
              공유 드라이브 바로 열기 <ExternalLink className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="btn-apple-ghost bg-black/[0.04] px-4 py-2.5 text-[14px] font-semibold inline-flex items-center gap-1.5"
            >
              {copied ? <Check className="w-4 h-4 text-[#1D8A4E]" /> : <Copy className="w-4 h-4" />}
              링크 복사
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-[#EEF6FF] border border-[#0071E3]/15 px-4 py-3 flex items-start gap-2.5 text-[13px] text-[#0B3D78] leading-relaxed">
          <Info className="w-4 h-4 text-[#0071E3] shrink-0 mt-0.5" />
          <span>
            <strong className="font-bold">접속 안내:</strong> 반드시 <strong className="font-semibold">학교 공식 Google 계정</strong>으로 로그인한 상태에서 열어야 공유 드라이브가 표시됩니다. 만약 권한이 보이지 않으면 전임 앨범 담당자 또는 학교 구글 관리자에게{' '}
            <strong className="font-semibold">졸업앨범(G12, G9, G6, K)</strong> 공유 드라이브 멤버 추가를 요청해 주세요.
          </span>
        </div>
      </section>

      {/* 3 Stored Folder Breakdown */}
      <section className="space-y-4">
        <h2 className="text-[22px] sm:text-[24px] font-bold tracking-[-0.02em]">
          <span className="text-[#1D1D1F]">보관된 3개 핵심 폴더.</span>{' '}
          <span className="text-[#6E6E73]">2025·2026 완성본 PDF와 2026 원본 사진 일체.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {BACKUP_FOLDERS.map((folder) => (
            <article key={folder.name} className="apple-card p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-2xl bg-[#F5F5F7] flex items-center justify-center shrink-0">
                    {folder.icon}
                  </div>
                  <span className={`text-[11.5px] font-bold px-2.5 py-0.5 rounded-full ${folder.badgeStyle}`}>
                    {folder.badge}
                  </span>
                </div>

                <div>
                  <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#6E6E73] mb-0.5">
                    <FolderOpen className="w-3.5 h-3.5" /> 폴더명
                  </div>
                  <h3 className="text-[17px] font-bold text-[#1D1D1F] leading-snug break-keep">
                    {folder.name}
                  </h3>
                </div>

                <p className="text-[13.5px] text-[#3A3A3C] leading-relaxed">{folder.summary}</p>

                <ul className="space-y-1.5 pt-1 text-[13px] text-[#6E6E73] leading-relaxed">
                  {folder.uses.map((u) => (
                    <li key={u} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3] shrink-0 mt-[8px]" />
                      <span>{u}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Step-by-Step Screenshots */}
      <section className="space-y-4">
        <h2 className="text-[22px] sm:text-[24px] font-bold tracking-[-0.02em]">
          <span className="text-[#1D1D1F]">찾아가는 방법.</span>{' '}
          <span className="text-[#6E6E73]">클릭하면 화면 캡처를 크게 볼 수 있습니다.</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[
            {
              step: 'STEP 01',
              title: '공유 드라이브 → 졸업앨범(G12, G9, G6, K) → -- 2026 앨범 BackUp',
              desc: 'Google 드라이브 왼쪽 메뉴에서 [공유 드라이브]를 열고 [졸업앨범(G12, G9, G6, K)] 안의 맨 위 폴더 [-- 2026 앨범 BackUp]으로 들어갑니다.',
              img: './previews/drive_backup_step1.png',
              idx: 0,
            },
            {
              step: 'STEP 02',
              title: '2025·2026 최종 앨범 PDF & 6·9·12학년 원본 사진 백업 확인',
              desc: '폴더 안에 [2025 앨범PDF], [2026 앨범PDF], [BackUp_6_9_12학년 원본 사진 전체 백업] 3개 폴더가 정리되어 있습니다.',
              img: './previews/drive_backup_step2.png',
              idx: 1,
            },
          ].map((card) => (
            <article key={card.step} className="apple-card overflow-hidden flex flex-col">
              <div className="p-5 pb-4 space-y-1.5">
                <span className="font-mono-num text-[11.5px] font-bold px-2.5 py-0.5 rounded-full bg-[#1D1D1F] text-white inline-block">
                  {card.step}
                </span>
                <h3 className="text-[16.5px] font-bold text-[#1D1D1F] leading-snug">{card.title}</h3>
                <p className="text-[13.5px] text-[#6E6E73] leading-relaxed">{card.desc}</p>
              </div>
              <div className="px-5 pb-5 mt-auto">
                <button
                  type="button"
                  onClick={() => setLightboxIdx(card.idx)}
                  className="relative w-full rounded-xl overflow-hidden border border-black/10 bg-[#FAFAFC] group block text-left"
                  aria-label={`${card.step} 캡처 크게 보기`}
                >
                  <img
                    src={card.img}
                    alt={card.title}
                    loading="lazy"
                    className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                  <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#1D1D1F]/80 backdrop-blur-md text-white text-[11.5px] font-semibold inline-flex items-center gap-1">
                    <ZoomIn className="w-3 h-3" /> 크게 보기
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Privacy Caution */}
      <div className="rounded-2xl bg-[#FEF2F2] border border-[#D70015]/20 p-5 flex items-start gap-3 text-[13.5px] text-[#8E0B18] leading-relaxed">
        <ShieldAlert className="w-5 h-5 text-[#D70015] shrink-0 mt-0.5" />
        <div>
          <div className="font-bold mb-0.5">개인정보 · 초상권 보호 안내</div>
          <div>
            최종 앨범 PDF와 6·9·12학년 원본 사진에는 학생과 교직원의 초상·개인정보가 포함되어 있습니다. 학교 졸업앨범 제작 및 공식 기록 관리 목적 외에는 외부 공유·유출이 되지 않도록 각별히 주의해 주세요.
          </div>
        </div>
      </div>

      <ImageLightbox
        slides={GUIDE_SLIDES}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
};
