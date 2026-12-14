import React from 'react';
import { GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA, EducationItem } from '@/data/content';

export const Education: React.FC = () => {
  const { education } = PORTFOLIO_DATA;

  return (
    <section
      id="education"
      data-section-theme="light"
      className="py-20 sm:py-28 border-b border-[#E2E8F0] bg-[#FBFBFA] text-[#1A1A1A]"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="w-5 h-[2px] bg-[#0F766E] rounded-full" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0F766E] font-semibold">
              09 — Academic Foundations
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-[#0F172A]">
            Education
          </h2>
        </div>

        {/* 2 Clean Compact Executive Degree Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {education.map((item: EducationItem) => (
            <div
              key={item.id}
              className="p-7 sm:p-8 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-[#2DD4BF]/45 transition-all duration-200 shadow-lg flex flex-col justify-between text-left text-white"
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#131B2E] border border-slate-700 flex items-center justify-center text-[#2DD4BF]">
                  <GraduationCap className="w-5 h-5" />
                </div>

                <span className="font-mono text-[11px] font-semibold text-slate-200 px-3 py-1 rounded-full bg-[#131B2E] border border-slate-700">
                  {item.timeline}
                </span>
              </div>

              <div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-[-0.02em] text-white leading-snug">
                  {item.degree}
                </h3>
                <p className="mt-1.5 text-sm sm:text-base text-slate-300 font-medium">
                  {item.institution}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
