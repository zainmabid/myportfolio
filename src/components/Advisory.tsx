import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Layers,
  Radio,
  CheckCircle2,
  FileCheck2,
  Calendar,
  ArrowUpRight
} from 'lucide-react';

interface AdvisoryEngagement {
  id: string;
  number: string;
  title: string;
  model: string;
  bestFor: string;
  whatYouGet: string;
  deliverable: string;
  icon: React.ElementType;
  featured?: boolean;
}

const ENGAGEMENTS: AdvisoryEngagement[] = [
  {
    id: 'tech-architecture-audit',
    number: '01',
    title: 'Tech & Architecture Audit',
    model: 'Fixed-Fee Engagement',
    bestFor:
      'Best for companies facing scaling bottlenecks, legacy system issues, or pre-investment technical due diligence.',
    whatYouGet:
      'A deep-dive review of your current software architecture, database performance, security posture, and integration workflows.',
    deliverable:
      'An actionable 90-day remediation roadmap with clear cost, stack, and risk recommendations.',
    icon: ShieldCheck
  },
  {
    id: 'fractional-cto-advisory',
    number: '02',
    title: 'Fractional CTO & Monthly Advisory',
    model: '10–15 Hrs/Week Retainer',
    bestFor:
      'Best for growing startups, SMEs, and software agencies needing senior technical direction.',
    whatYouGet:
      'Ongoing architectural sign-offs, engineering team mentorship, sprint/delivery oversight, and pre-sales technical support for complex client proposals.',
    deliverable:
      'Predictable weekly leadership, faster delivery cycles, and zero costly architectural mistakes.',
    icon: Layers,
    featured: true
  },
  {
    id: 'wms-rfid-feasibility',
    number: '03',
    title: 'WMS / RFID Feasibility & Vendor Selection',
    model: 'Fixed-Scope',
    bestFor:
      'Best for warehouses, manufacturers, and retail chains planning Industry 4.0 or Auto-ID upgrades.',
    whatYouGet:
      'On-site/remote workflow mapping, hardware/tag feasibility analysis, RFP/SOW drafting, and unbiased vendor evaluation.',
    deliverable:
      'A vendor-neutral blueprint that ensures you buy the right hardware and software the first time.',
    icon: Radio
  }
];

export const Advisory: React.FC = () => {
  const whatsappDiscoveryUrl =
    "https://wa.me/923205270594?text=" +
    encodeURIComponent(
      "Hi Zain, I'd like to book a 20-minute discovery call regarding Advisory & Fractional Leadership."
    );

  return (
    <section
      id="advisory"
      data-section-theme="light"
      className="py-24 sm:py-32 border-b border-[#E2E8F0] bg-[#FBFBFA]"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
        {/* Refined Editorial Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="w-5 h-[2px] bg-[#0F766E] rounded-full" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0F766E] font-semibold">
              02 — Advisory &amp; Fractional Leadership
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-[#1A1A1A] leading-tight">
            Advisory &amp; Fractional Leadership
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#475569] leading-relaxed">
            Senior enterprise architecture and supply chain automation expertise—without the full-time executive overhead.
          </p>
        </div>

        {/* 3 Engagement Model Cards — Unified Navy + Restrained Teal Palette */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {ENGAGEMENTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className={`group relative rounded-2xl bg-[#0F172A] border p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 text-left overflow-hidden ${
                  item.featured
                    ? 'border-[#2DD4BF]/55 shadow-2xl ring-1 ring-[#2DD4BF]/20'
                    : 'border-slate-800 hover:border-slate-600 shadow-lg hover:shadow-xl'
                }`}
              >
                {/* Top Restrained Teal Highlight Bar for Featured Fractional CTO */}
                {item.featured && (
                  <div
                    className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0F766E] via-[#2DD4BF] to-[#0F766E]"
                    aria-hidden="true"
                  />
                )}

                <div className="relative z-10 flex flex-col flex-1">
                  {/* Top Row: Icon + Engagement Type Pill */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                        item.featured
                          ? 'bg-[#0F766E]/20 border-[#2DD4BF]/40 text-[#2DD4BF]'
                          : 'bg-[#131B2E] border-slate-700/80 text-slate-200 group-hover:border-slate-500'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <span
                      className={`font-mono text-[10px] uppercase font-semibold px-3 py-1 rounded-full border tracking-wider whitespace-nowrap ${
                        item.featured
                          ? 'border-[#2DD4BF]/40 text-[#2DD4BF] bg-[#2DD4BF]/10'
                          : 'border-slate-700 text-slate-300 bg-[#131B2E]'
                      }`}
                    >
                      {item.model}
                    </span>
                  </div>

                  {/* Card Number + Title */}
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400 font-semibold mb-1.5 flex items-center justify-between">
                    <span>Engagement {item.number}</span>
                    {item.featured && (
                      <span className="text-[10px] text-[#2DD4BF] font-semibold">
                        Ongoing Leadership
                      </span>
                    )}
                  </div>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-white leading-snug">
                    {item.title}
                  </h3>

                  {/* Best For Context */}
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed pb-5 border-b border-slate-800">
                    {item.bestFor}
                  </p>

                  {/* What You Get & Deliverable */}
                  <div className="mt-5 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          item.featured ? 'text-[#2DD4BF]' : 'text-slate-400'
                        }`}
                      />
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 font-semibold mb-1">
                          What You Get
                        </div>
                        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                          {item.whatYouGet}
                        </p>
                      </div>
                    </div>

                    {/* Deliverable Callout */}
                    <div
                      className={`p-4 rounded-xl bg-[#131B2E] border border-slate-800 border-l-[3px] ${
                        item.featured ? 'border-l-[#2DD4BF]' : 'border-l-slate-500'
                      }`}
                    >
                      <div
                        className={`font-mono text-[10px] uppercase tracking-wider font-semibold mb-1 flex items-center gap-1.5 ${
                          item.featured ? 'text-[#2DD4BF]' : 'text-slate-300'
                        }`}
                      >
                        <FileCheck2 className="w-3.5 h-3.5 shrink-0" />
                        <span>Deliverable</span>
                      </div>
                      <p className="text-xs sm:text-sm text-white/95 leading-relaxed font-medium">
                        {item.deliverable}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Prominent Executive Discovery Call CTA Strip */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-5 p-6 sm:p-8 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs">
          <div className="text-center sm:text-left">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F766E] font-semibold">
              Direct Executive Access
            </div>
            <p className="font-heading text-lg sm:text-xl font-bold text-[#1A1A1A] mt-0.5">
              Ready to align your technology roadmap or Auto-ID deployment?
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              href={whatsappDiscoveryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white font-semibold text-sm transition-all shadow-md"
            >
              <Calendar className="w-4 h-4 text-[#2DD4BF]" />
              <span>Book a 20-Minute Discovery Call</span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
};
