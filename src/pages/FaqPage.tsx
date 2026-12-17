import React, { useEffect, useState } from 'react';
import { ChevronDown, Users, AlertTriangle, MessageCircle, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { FAQ_ITEMS, ROLES_MATRIX, type FaqCategory } from '../data/faq';
import { GradeRolesSection } from '../components/GradeRolesSection';

const FAQ_CATS: FaqCategory[] = ['전체', '일정·입찰', '촬영·편입생', '구입·징수', '검수·마무리'];

interface FaqPageProps {
  focusId?: string;
}

export const FaqPage: React.FC<FaqPageProps> = ({ focusId }) => {
  const [cat, setCat] = useState<FaqCategory>('전체');
  const visibleFaqs = cat === '전체' ? FAQ_ITEMS : FAQ_ITEMS.filter((f) => f.category === cat);

  useEffect(() => {
    if (!focusId) return;
    setCat('전체');
    const t = setTimeout(() => {
      const targetId = focusId === 'grade-roles-2026' ? 'grade-roles-2026-heading' : focusId;
      const el = document.getElementById(targetId);
      if (el) {
        if (el.tagName === 'DETAILS') {
          (el as HTMLDetailsElement).open = true;
        }
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
    return () => clearTimeout(t);
  }, [focusId]);

  return (
    <div className="space-y-12 pb-12">
      <div className="pt-4 sm:pt-6 space-y-3">
        <h1 className="text-[32px] sm:text-[40px] font-bold tracking-[-0.03em] leading-[1.18]">
          <span className="text-[#1D1D1F]">FAQ · 협업 맵.</span>{' '}
          <span className="text-[#6E6E73]">2026년 실제 대응 사례와 부서별 역할 정리.</span>
        </h1>
        <div className="rounded-2xl bg-[#FFF6EB] border border-[#BF4800]/20 px-4 py-3 flex items-start gap-2.5 text-[13.5px] text-[#7C3100] leading-relaxed">
          <AlertTriangle className="w-4 h-4 text-[#BF4800] shrink-0 mt-0.5" />
          <span>
            <strong className="font-bold">참고 안내:</strong> 아래 답변은 <strong className="font-semibold">2026학년도 실제 진행 기준</strong>을 기록한 것입니다. 입찰·계약·단가·스쿨뱅킹 징수·예산 품의 등 돈과 관련된 사항은 매년 변동될 수 있으므로 <strong className="font-semibold">반드시 해당 연도 행정실 담당자에게 먼저 확인</strong>하세요.
          </span>
        </div>
      </div>

      {/* FAQ Section using Native <details> Accordion */}
      <section className="space-y-4" aria-labelledby="faq-section-heading">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 id="faq-section-heading" className="text-[22px] font-bold text-[#1D1D1F] tracking-[-0.02em]">
            자주 겪는 돌발상황 Q&A ({FAQ_ITEMS.length}선)
          </h2>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {FAQ_CATS.map((c) => {
              const active = c === cat;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold shrink-0 transition-colors ${
                    active ? 'bg-[#1D1D1F] text-white' : 'bg-white text-[#1D1D1F] hover:bg-black/5 border border-black/6'
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>

        <div className="apple-card divide-y divide-black/8 overflow-hidden">
          {visibleFaqs.map((item) => (
            <details
              key={item.id}
              id={item.id}
              open={focusId === item.id}
              className={`apple-accordion group scroll-mt-16 ${
                focusId === item.id ? 'bg-[#EEF6FF]/40' : ''
              }`}
            >
              <summary className="px-6 py-5 flex items-center justify-between gap-4 hover:bg-black/[0.015] transition-colors">
                <div className="flex items-start sm:items-center gap-3">
                  <span className="text-[11.5px] font-semibold px-2.5 py-0.5 rounded-full bg-black/[0.05] text-[#6E6E73] shrink-0 mt-0.5 sm:mt-0">
                    {item.category}
                  </span>
                  <span className="text-[15.5px] font-semibold text-[#1D1D1F] leading-snug">{item.question}</span>
                </div>
                <ChevronDown className="w-4 h-4 text-[#6E6E73] shrink-0 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <div className="px-6 pb-5 pt-1 text-[14.5px] text-[#3A3A3C] leading-[1.7] space-y-2.5">
                <p>{item.answer}</p>
                {item.tip && (
                  <div className="px-4 py-2.5 rounded-xl bg-[#F5F5F7] text-[13px] text-[#1D1D1F]">
                    <span className="font-bold text-[#0071E3] mr-1.5">팁</span>
                    {item.tip}
                  </div>
                )}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* 2026 주무부서(9학년부) · 학년별 담당자 및 역할 구분표 */}
      <GradeRolesSection defaultExpandedTable={true} />

      {/* 앨범 전용 단체 카카오톡방 투명 소통 원칙 */}
      <section id="kakao-collab-rule" className="space-y-4 scroll-mt-16" aria-labelledby="kakao-collab-heading">
        <div className="apple-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-black/8">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-[12px] font-bold px-3 py-1 rounded-full bg-[#FFF6EB] text-[#8A3B00]">
                <MessageCircle className="w-3.5 h-3.5 text-[#BF4800]" />
                업무 혼선 방지 · 투명 소통 원칙 (2026 운영 경험)
              </div>
              <h2 id="kakao-collab-heading" className="text-[22px] sm:text-[25px] font-bold tracking-[-0.02em] text-[#1D1D1F]">
                앨범 전용 단체 카카오톡방에서 모두가 투명하게 소통했습니다.
              </h2>
              <p className="text-[14.5px] text-[#3A3A3C] leading-relaxed max-w-[74ch]">
                개인적으로 업무를 부탁하거나 개별 연락을 따로 주고받으면 전달 누락과 오해가 생기기 쉽습니다. 2026년에는{' '}
                <strong className="font-semibold text-[#1D1D1F]">앨범 담당 부장 · 각 학년 앨범 담당자 · 앨범 사장님</strong>이 한 공간에서 투명하게 소통하는{' '}
                <strong className="font-semibold text-[#1D1D1F]">앨범 전용 단체 카카오톡방</strong>을 협업 중심으로 운영했습니다.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 shrink-0">
              {['앨범 담당 부장', '학년별 앨범 담당자', '앨범 사장님(업체)'].map((member) => (
                <span
                  key={member}
                  className="px-3 py-1 rounded-full bg-[#F5F5F7] border border-black/6 text-[12.5px] font-semibold text-[#1D1D1F]"
                >
                  {member}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* 핵심 소통 원칙 */}
            <div className="rounded-2xl bg-[#FAFAFC] border border-black/6 p-5 space-y-3">
              <div className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#0051A3]">
                <ShieldCheck className="w-4 h-4 text-[#0071E3]" />
                핵심 운영 원칙
              </div>
              <ul className="space-y-2.5 text-[13.5px] text-[#3A3A3C] leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3] shrink-0 mt-[8px]" />
                  <span>
                    <strong className="font-semibold text-[#1D1D1F]">단톡방 중심 일원화:</strong> 모든 업무 공유, 일정·시안 의사소통, 오류 확인 및 해결 과정을 앨범 전용 단체 카카오톡방에서 진행했습니다.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3] shrink-0 mt-[8px]" />
                  <span>
                    <strong className="font-semibold text-[#1D1D1F]">개별 부탁·사적 연락 지양:</strong> 개인 메시지로 따로 업무를 요청하거나 협의하면 다른 담당자가 상황을 알 수 없어 추후 혼선과 오해가 발생합니다.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0071E3] shrink-0 mt-[8px]" />
                  <span>
                    <strong className="font-semibold text-[#1D1D1F]">유일한 예외:</strong> 아주 민감한 프라이버시가 필요한 개인적인 사안에 한해서만 예외적으로 개별 소통했습니다.
                  </span>
                </li>
              </ul>
            </div>

            {/* 기대 효과 */}
            <div className="rounded-2xl bg-[#F6F9FF] border border-[#0071E3]/15 p-5 space-y-3">
              <div className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#0051A3]">
                <CheckCircle2 className="w-4 h-4 text-[#1D8A4E]" />
                투명한 소통 공간의 기대 효과
              </div>
              <ul className="space-y-2.5 text-[13.5px] text-[#3A3A3C] leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1D8A4E] shrink-0 mt-[8px]" />
                  <span>
                    <strong className="font-semibold text-[#1D1D1F]">업무 오해·전달 누락 해소:</strong> 부장·담당자·사장님이 같은 대화 기록을 함께 보므로 합의 내용과 진행 상황이 투명하게 남습니다.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1D8A4E] shrink-0 mt-[8px]" />
                  <span>
                    <strong className="font-semibold text-[#1D1D1F]">혼선을 유발시킬 수 있는 개별 부탁 감소:</strong> 모두가 함께 보는 공식 업무 공간에서는 혼선을 유발시킬 수 있는 개별 부탁도 자연스럽게 줄어듭니다.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1D8A4E] shrink-0 mt-[8px]" />
                  <span>
                    <strong className="font-semibold text-[#1D1D1F]">신속한 오류 확인 및 해결:</strong> 촬영·편집·검수 중 발견된 오류를 즉석에서 공유하고 바로 조율해 처리 속도가 빨라집니다.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Role Matrix (No personal names — evergreen by role) */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-[#0071E3]" />
          <h2 className="text-[22px] font-bold text-[#1D1D1F] tracking-[-0.02em]">
            교내·외 협업 역할 맵 (직책 기준 · 매년 재사용)
          </h2>
        </div>

        <div className="apple-card p-6">
          <div className="table-scroll-region" tabIndex={0} role="region" aria-label="부서별 협업 역할표">
            <table className="w-full text-left border-collapse text-[14px] min-w-[680px]">
              <thead>
                <tr className="border-b border-black/10 text-[#6E6E73] text-[13px]">
                  <th className="py-3 px-3 w-52">역할 / 부서</th>
                  <th className="py-3 px-3 w-32">주요 협업 시기</th>
                  <th className="py-3 px-3">핵심 담당 역할</th>
                  <th className="py-3 px-3 w-56">주고받는 자료 · 포인트</th>
                </tr>
              </thead>
              <tbody>
                {ROLES_MATRIX.map((r) => (
                  <tr key={r.role} className="border-b border-black/6 hover:bg-black/[0.015] align-top">
                    <td className="py-3.5 px-3 font-bold text-[#1D1D1F]">{r.role}</td>
                    <td className="py-3.5 px-3 font-semibold text-[#0071E3]">{r.timing}</td>
                    <td className="py-3.5 px-3 text-[#3A3A3C] leading-relaxed">{r.responsibilities}</td>
                    <td className="py-3.5 px-3 text-[#6E6E73] leading-relaxed">{r.handoff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
