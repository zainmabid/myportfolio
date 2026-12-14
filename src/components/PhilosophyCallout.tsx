import React from 'react';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Business Problem First',
    description:
      'Diagnose operational bottlenecks, commercial constraints, and executive goals before selecting any technology.'
  },
  {
    number: '02',
    title: 'Strategy to Architecture',
    description:
      'Connect business strategy directly with scalable enterprise software, cloud infrastructure, and integration design.'
  },
  {
    number: '03',
    title: 'Practical Implementation',
    description:
      'Lead hands-on rollout, vendor governance, and team execution rather than stopping at recommendations.'
  },
  {
    number: '04',
    title: 'Measurable Outcomes',
    description:
      'Focus on operational efficiency, physical-to-digital synchronization, and dependable real-world business results.'
  }
];

export const PhilosophyCallout: React.FC = () => {
  return (
    <section
      id="philosophy"
      data-section-theme="light"
      className="py-20 sm:py-28 border-b border-[#E2E8F0] bg-[#F4F4F0] text-[#1A1A1A]"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="w-5 h-[2px] bg-[#0F766E] rounded-full" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0F766E] font-semibold">
              Executive Philosophy
            </span>
          </div>

          <h2 className="font-heading text-2xl sm:text-3xl lg:text-[2.5rem] font-bold tracking-[-0.02em] text-[#0F172A] leading-[1.2]">
            Technology only creates value when{' '}
            <span className="text-[#0F766E]">business strategy, architecture, and human workflows</span>{' '}
            operate in alignment.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRINCIPLES.map((item) => (
            <div
              key={item.number}
              className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-2xs flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-[11px] font-semibold text-[#0F766E] tracking-widest">
                  {item.number}
                </span>
                <h3 className="font-heading text-base font-bold text-[#0F172A] mt-2 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
