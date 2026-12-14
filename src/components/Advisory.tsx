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
import { BarcodeDivider } from './Barcode';

interface AdvisoryEngagement {
  id: string;
  number: string;
  title: string;
  model: string;
  bestFor: string;
  whatYouGet: string;
  deliverable: string;
  icon: React.ElementType;
  badgeClass: string;
  accentBarClass: string;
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
    icon: ShieldCheck,
    badgeClass: 'border-sky-500/30 text-sky-300 bg-sky-500/10',
    accentBarClass: 'border-l-sky-400'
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
    badgeClass: 'border-emerald-500/35 text-emerald-300 bg-emerald-500/15',
    accentBarClass: 'border-l-emerald-400',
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
    icon: Radio,
    badgeClass: 'border-indigo-500/30 text-indigo-300 bg-indigo-500/10',
    accentBarClass: 'border-l-indigo-400'
  }
];

export const Advisory: React.FC = () => {
  return (
    <section
      id="advisory"
      data-section-theme="light"
      className="py-28 sm:py-36 border-b border-[#E2E8F0] bg-[#FBFBFA]"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2E8F0] font-mono text-[11px] uppercase tracking-wider text-[#1A1A1A] mb-3 shadow-xs">
            [ ADVISORY &amp; FRACTIONAL CONSULTING ]
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-[#1A1A1A] leading-tight">
            Advisory &amp; Fractional Leadership
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#475569] leading-relaxed">
            Senior enterprise architecture and supply chain automation expertise—without the full-time executive overhead.
          </p>
        </div>

        {/* 3 Engagement Model Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {ENGAGEMENTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className={`group relative rounded-3xl bg-[#0F172A] border p-7 sm:p-8 flex flex-col justify-between shadow-xl hover:shadow-2xl transition-all duration-300 text-left overflow-hidden ${
                  item.featured
                    ? 'border-slate-600 ring-1 ring-emerald-500/20'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Subtle Ambient Corner Glow */}
                <div
                  className="absolute -top-20 -right-20 w-44 h-44 rounded-full bg-slate-700/20 blur-2xl pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex flex-col flex-1">
                  {/* Top Row: Icon + Engagement Type Pill */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-[#131B2E] border border-slate-700/80 flex items-center justify-center text-white shadow-inner group-hover:border-slate-500 transition-colors shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>

                    <span
                      className={`font-mono text-[10px] uppercase font-bold px-3 py-1 rounded-full border tracking-wider whitespace-nowrap ${item.badgeClass}`}
                    >
                      {item.model}
                    </span>
                  </div>

                  {/* Card Number + Title */}
                  <div className="font-mono text-[11px] uppercase tracking-widest text-slate-400 font-semibold mb-1.5">
                    ENGAGEMENT // {item.number}
                  </div>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-white leading-snug">
                    {item.title}
                  </h3>

                  {/* Best For Context */}
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed pb-5 border-b border-slate-800">
                    {item.bestFor}
                  </p>

                  {/* What You Get */}
                  <div className="mt-5 space-y-4 flex-1">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">
                          What You Get
                        </div>
                        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                          {item.whatYouGet}
                        </p>
                      </div>
                    </div>

                    {/* Deliverable Callout */}
                    <div
                      className={`p-4 rounded-xl bg-[#131B2E] border border-slate-800 border-l-4 ${item.accentBarClass}`}
                    >
                      <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-400 font-bold mb-1 flex items-center gap-1.5">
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

        {/* Bottom CTA Strip */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-5 p-6 sm:p-8 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs">
          <div className="text-center sm:text-left">
            <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
              DIRECT EXECUTIVE ACCESS
            </div>
            <p className="font-heading text-lg sm:text-xl font-bold text-[#1A1A1A] mt-0.5">
              Ready to align your architecture or Auto-ID roadmap?
            </p>
          </div>

          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            href="#contact"
            className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white font-semibold text-sm transition-all shadow-md shrink-0"
          >
            <Calendar className="w-4 h-4 text-emerald-400" />
            <span>Book a 20-Minute Discovery Call</span>
            <ArrowUpRight className="w-4 h-4" />
          </motion.a>
        </div>

        <BarcodeDivider label="SECTION // ADVISORY" />
      </div>
    </section>
  );
};
