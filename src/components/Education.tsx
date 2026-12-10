import React from 'react';
import { GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA, EducationItem } from '@/data/content';
import { BarcodeDivider } from './Barcode';

export const Education: React.FC = () => {
  const { education } = PORTFOLIO_DATA;

  return (
    <section
      id="education"
      data-section-theme="dark"
      className="py-24 sm:py-32 border-b border-slate-800 bg-[#0F172A] text-white"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
        {/* Section Heading */}
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 font-mono text-[11px] uppercase tracking-wider text-slate-200 mb-3 shadow-xs">
            [ 07 // ACADEMIC FOUNDATIONS ]
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-white">
            Education
          </h2>
        </div>

        {/* 2 Clean, Minimal Degree Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {education.map((item: EducationItem) => (
            <div
              key={item.id}
              className="p-7 sm:p-8 rounded-2xl bg-[#131B2E] border border-slate-800 hover:border-slate-600 hover:shadow-xl transition-all duration-200 shadow-md flex flex-col justify-between text-left"
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-slate-800/90 border border-slate-700 flex items-center justify-center text-slate-200">
                  <GraduationCap className="w-5 h-5" />
                </div>

                <span className="font-mono text-[11px] font-semibold text-slate-300 px-3 py-1 rounded-md bg-slate-800/90 border border-slate-700/80">
                  {item.timeline}
                </span>
              </div>

              <div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-[-0.02em] text-white leading-snug">
                  {item.degree}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-300 font-medium">
                  {item.institution}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <BarcodeDivider label="SECTION // 07-08" />
        </div>
      </div>
    </section>
  );
};
