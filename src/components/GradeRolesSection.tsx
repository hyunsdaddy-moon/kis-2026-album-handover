import React, { useState } from 'react';
import { Users, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import { GRADE_ROLE_COMPARISON, GRADE_TEAM_2026, ROLE_BOUNDARY_TIPS } from '../data/faq';

interface GradeRolesSectionProps {
  defaultExpandedTable?: boolean;
}

export const GradeRolesSection: React.FC<GradeRolesSectionProps> = ({
  defaultExpandedTable = true,
}) => {
  const [tableOpen, setTableOpen] = useState(defaultExpandedTable);

  return (
    <section className="space-y-6" aria-labelledby="grade-roles-2026-heading">
      <div>
        <div className="inline-flex items-center gap-1.5 text-[12px] font-bold px-3 py-1 rounded-full bg-[#EEF6FF] text-[#0051A3] mb-2">
          <Users className="w-3.5 h-3.5" /> 2026 주무부서: 중등 9학년부
        </div>
        <h2 id="grade-roles-2026-heading" className="text-[24px] sm:text-[28px] font-bold tracking-[-0.025em]">
          <span className="text-[#1D1D1F]">2026 주무부서 · 학년별 담당자 및 역할 구분.</span>{' '}
          <span className="text-[#6E6E73]">9학년부(주무)와 유치원·6·12학년이 맡았던 일.</span>
        </h2>
      </div>

      {/* 4 School-Level Team Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {GRADE_TEAM_2026.map((team) => (
          <article
            key={team.id}
            className={`p-5 flex flex-col justify-between gap-4 ${
              team.isLead ? 'apple-card-dark' : 'apple-card'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[11.5px] font-bold px-2.5 py-0.5 rounded-full ${
                    team.isLead
                      ? 'bg-[#0071E3] text-white'
                      : 'bg-black/[0.06] text-[#3A3A3C]'
                  }`}
                >
                  {team.badge}
                </span>
                <span
                  className={`text-[12px] font-semibold ${
                    team.isLead ? 'text-[#A1A1A6]' : 'text-[#6E6E73]'
                  }`}
                >
                  2026 구성
                </span>
              </div>

              <h3
                className={`text-[19px] font-bold tracking-[-0.02em] ${
                  team.isLead ? 'text-white' : 'text-[#1D1D1F]'
                }`}
              >
                {team.schoolLevel}
              </h3>

              {/* Head & Manager Roster Box */}
              <div
                className={`rounded-xl p-3 space-y-1.5 text-[13px] ${
                  team.isLead
                    ? 'bg-white/10 border border-white/12'
                    : 'bg-[#F5F5F7] border border-black/5'
                }`}
              >
                {team.headTitle && team.headName && (
                  <div className="flex items-center justify-between gap-2">
                    <span className={team.isLead ? 'text-[#D1D1D6]' : 'text-[#6E6E73]'}>
                      {team.headTitle}
                    </span>
                    <span className={`font-bold whitespace-nowrap shrink-0 ${team.isLead ? 'text-white' : 'text-[#1D1D1F]'}`}>
                      {team.headName} 선생님
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between gap-2">
                  <span className={team.isLead ? 'text-[#D1D1D6]' : 'text-[#6E6E73]'}>
                    {team.managerTitle}
                  </span>
                  <span
                    className={`font-bold whitespace-nowrap shrink-0 ${
                      team.isLead ? 'text-[#64D2FF]' : 'text-[#0071E3]'
                    }`}
                  >
                    {team.managerName} 선생님
                  </span>
                </div>
              </div>

              <p
                className={`text-[13px] leading-relaxed ${
                  team.isLead ? 'text-[#E5E5EA]' : 'text-[#3A3A3C]'
                }`}
              >
                {team.summary}
              </p>

              <ul
                className={`space-y-1.5 pt-1 text-[12.5px] leading-relaxed ${
                  team.isLead ? 'text-[#D1D1D6]' : 'text-[#6E6E73]'
                }`}
              >
                {team.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 mt-[7px] ${
                        team.isLead ? 'bg-[#64D2FF]' : 'bg-[#0071E3]'
                      }`}
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {/* Period-by-Period Detailed Comparison Table */}
      <div className="apple-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-[18px] font-bold text-[#1D1D1F] tracking-[-0.015em]">
              시기별 상세 업무 비교표 (주무부서 9학년부 vs 유치원 · 6학년 · 12학년)
            </h3>
            <p className="text-[13px] text-[#6E6E73] mt-0.5">
              2026학년도 실제 진행 기록 기준이며, 2027년에는 주무부서 배정과 학교 여건에 맞게 조정하실 수 있습니다.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setTableOpen((v) => !v)}
            className="btn-apple-ghost px-3 py-1.5 text-[12.5px] font-semibold inline-flex items-center gap-1 shrink-0 self-start sm:self-center no-print"
          >
            {tableOpen ? (
              <>
                비교표 접기 <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                비교표 펼치기 <ChevronDown className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

        {tableOpen && (
          <div
            className="table-scroll-region"
            tabIndex={0}
            role="region"
            aria-label="2026 주무부서와 학년별 시기별 업무 비교표"
          >
            <table className="w-full text-left border-collapse text-[13px] min-w-[920px]">
              <thead>
                <tr className="border-b border-black/10 text-[12.5px]">
                  <th className="py-3 px-3 w-32 text-[#6E6E73]">시기</th>
                  <th className="py-3 px-3 w-[31%] text-[#0051A3] bg-[#EEF6FF]/60 rounded-tl-xl">
                    주무부서 · 중등 9학년부<br />
                    <span className="font-normal text-[11.5px] text-[#3A3A3C]">
                      김병관 부장(주무 총괄) · 문종배 담당(간사)
                    </span>
                  </th>
                  <th className="py-3 px-3 w-[19%] text-[#1D1D1F]">
                    유치원 (사랑반)<br />
                    <span className="font-normal text-[11.5px] text-[#6E6E73]">
                      권수연 담당
                    </span>
                  </th>
                  <th className="py-3 px-3 w-[19%] text-[#1D1D1F]">
                    초등 6학년<br />
                    <span className="font-normal text-[11.5px] text-[#6E6E73]">
                      박진성 부장 · 이한영 담당
                    </span>
                  </th>
                  <th className="py-3 px-3 w-[19%] text-[#1D1D1F]">
                    고등 12학년<br />
                    <span className="font-normal text-[11.5px] text-[#6E6E73]">
                      유종현 부장 · 유리라 담당
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {GRADE_ROLE_COMPARISON.map((row) => (
                  <tr
                    key={row.period}
                    className="border-b border-black/6 hover:bg-black/[0.012] align-top"
                  >
                    <td className="py-3.5 px-3">
                      <div className="font-bold text-[#1D1D1F]">{row.period}</div>
                      <div className="text-[11.5px] text-[#6E6E73] mt-0.5">{row.subLabel}</div>
                    </td>
                    <td className="py-3.5 px-3 bg-[#EEF6FF]/25">
                      <ul className="space-y-1 text-[#1D1D1F] leading-relaxed">
                        {row.lead9.map((item) => (
                          <li key={item} className="flex items-start gap-1.5">
                            <span className="text-[#0071E3] font-bold">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="py-3.5 px-3">
                      <ul className="space-y-1 text-[#3A3A3C] leading-relaxed">
                        {row.kinder.map((item) => (
                          <li key={item} className="flex items-start gap-1.5">
                            <span className="text-[#86868B]">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="py-3.5 px-3">
                      <ul className="space-y-1 text-[#3A3A3C] leading-relaxed">
                        {row.grade6.map((item) => (
                          <li key={item} className="flex items-start gap-1.5">
                            <span className="text-[#86868B]">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="py-3.5 px-3">
                      <ul className="space-y-1 text-[#3A3A3C] leading-relaxed">
                        {row.grade12.map((item) => (
                          <li key={item} className="flex items-start gap-1.5">
                            <span className="text-[#86868B]">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 4 Key Boundary Clarifications */}
        <div className="pt-2 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#1D1D1F]">
            <ShieldCheck className="w-4 h-4 text-[#0071E3]" />
            실무에서 특히 헷갈리기 쉬웠던 역할 경계 4가지 (2026 정리)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ROLE_BOUNDARY_TIPS.map((tip) => (
              <div
                key={tip.topic}
                className="rounded-xl bg-[#F5F5F7] border border-black/5 px-4 py-3 text-[13px] leading-relaxed"
              >
                <div className="font-bold text-[#1D1D1F] mb-0.5">{tip.topic}</div>
                <div className="text-[#3A3A3C]">{tip.owner}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
