import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  Landmark,
  GraduationCap,
  Factory,
  Building2,
  Database,
  QrCode,
  Package,
  Paintbrush,
  Warehouse,
  Lock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { PORTFOLIO_DATA, ImpactVertical, SubSectorItem } from '@/data/content';

const PARENT_ICON_MAP = {
  Shield,
  Landmark,
  GraduationCap,
  Factory
};

const MICRO_ICON_MAP = {
  Building2,
  Database,
  GraduationCap,
  QrCode,
  Package,
  Paintbrush,
  Warehouse
};

const SECTOR_EXPOSURE_TAGS = [
  'Smart Manufacturing & Industry 4.0',
  'Manufacturing & Industrial Operations',
  'Enterprise Technology & Software',
  'Retail & Distribution',
  'Education & Institutional Environments',
  'Healthcare & Specialized Operations'
];

export const Industries: React.FC = () => {
  const { impactVerticals } = PORTFOLIO_DATA;

  // Order Industry 4.0 / Manufacturing & Logistics first for prominence while preserving all 4 verticals
  const orderedVerticals = [
    ...impactVerticals.filter((v) => v.id === 'manufacturing-logistics'),
    ...impactVerticals.filter((v) => v.id !== 'manufacturing-logistics')
  ];

  const [selectedId, setSelectedId] = useState<string>(
    orderedVerticals[0]?.id || 'manufacturing-logistics'
  );

  const selectedVertical =
    orderedVerticals.find((v) => v.id === selectedId) || orderedVerticals[0];

  const renderDetailPanel = (vertical: ImpactVertical) => {
    const isClassified = vertical.id === 'strategic-defense' || !vertical.canExpand;

    if (isClassified) {
      return (
        <div className="p-7 sm:p-9 rounded-2xl bg-[#131B2E] border border-slate-800 shadow-xl text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B1220] border border-slate-700 font-mono text-[10px] uppercase tracking-wider text-slate-300 font-semibold mb-4">
            <Lock className="w-3 h-3 text-[#2DD4BF]" />
            <span>Confidentiality &amp; NDA Scope</span>
          </div>

          <h3 className="font-heading text-2xl font-bold text-white tracking-tight">
            {vertical.title}
          </h3>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            {vertical.description}
          </p>

          <div className="mt-6 p-5 rounded-xl bg-[#0B1220] border border-slate-800 border-l-[3px] border-l-[#2DD4BF]">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#2DD4BF] font-semibold mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Compliance Notice</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Due to strict non-disclosure agreements and institutional security protocols, project architectures, entity names, and internal deployment frameworks in this vertical remain anonymized.
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className="p-7 sm:p-9 rounded-2xl bg-[#131B2E] border border-slate-800 shadow-xl text-left">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-800">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#2DD4BF] font-semibold block mb-1">
              {vertical.tag.replace('//', '•')}
            </span>
            <h3 className="font-heading text-2xl font-bold text-white tracking-tight">
              {vertical.title}
            </h3>
          </div>
          <span className="font-mono text-[11px] text-slate-400">
            {vertical.subSectors?.length || 0} Focus Areas
          </span>
        </div>

        <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
          {vertical.description}
        </p>

        <div className="space-y-4">
          {vertical.subSectors?.map((sub: SubSectorItem) => {
            const SubIcon = MICRO_ICON_MAP[sub.iconName] || Building2;
            return (
              <div
                key={sub.id}
                className="p-5 rounded-xl bg-[#0B1220] border border-slate-800 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#131B2E] border border-slate-700/80 flex items-center justify-center text-[#2DD4BF] shrink-0">
                      <SubIcon className="w-4 h-4" />
                    </div>
                    <h4 className="font-heading text-base font-bold text-white">
                      {sub.title}
                    </h4>
                  </div>

                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#131B2E] border border-slate-700 text-[#2DD4BF] font-semibold shrink-0">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{sub.statusTag}</span>
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-12">
                  {sub.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section
      id="industries"
      data-section-theme="dark"
      className="py-24 sm:py-32 border-b border-slate-800 bg-[#0B1220] text-white"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="w-5 h-[2px] bg-[#2DD4BF] rounded-full" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2DD4BF] font-semibold">
              04 — Industries &amp; Sectors
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-white leading-tight">
            Industry Exposure &amp; Sector Capabilities
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Enterprise software, systems integration, and Industry 4.0 operational automation adapted to the compliance and workflow realities of each sector.
          </p>
        </div>

        {/* Factual Sector Exposure Breadth Strip */}
        <div className="flex flex-wrap gap-2 mb-12 pb-6 border-b border-slate-800">
          {SECTOR_EXPOSURE_TAGS.map((tag, idx) => (
            <span
              key={tag}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full font-mono text-[11px] tracking-wide border ${
                idx === 0
                  ? 'bg-[#0F766E]/20 border-[#2DD4BF]/40 text-[#2DD4BF] font-semibold'
                  : 'bg-[#131B2E] border-slate-800 text-slate-300'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  idx === 0 ? 'bg-[#2DD4BF]' : 'bg-slate-500'
                }`}
                aria-hidden="true"
              />
              <span>{tag}</span>
            </span>
          ))}
        </div>

        {/* Master-Detail Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Column: 4 Verticals */}
          <div className="lg:col-span-5 flex flex-col space-y-3.5">
            {orderedVerticals.map((vertical: ImpactVertical) => {
              const ParentIcon = PARENT_ICON_MAP[vertical.iconName] || Shield;
              const isSelected = selectedId === vertical.id;
              const isClassified = vertical.id === 'strategic-defense' || !vertical.canExpand;
              const subCount = vertical.subSectors?.length || 0;

              return (
                <div key={vertical.id} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => setSelectedId(vertical.id)}
                    className={`relative w-full rounded-2xl p-5 sm:p-6 border transition-all duration-200 text-left cursor-pointer ${
                      isSelected
                        ? 'bg-[#131B2E] border-[#2DD4BF]/60 shadow-lg ring-1 ring-[#2DD4BF]/20'
                        : 'bg-[#0F172A] border-slate-800 hover:border-slate-700 hover:bg-[#131B2E]/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-3.5">
                      <div
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors ${
                          isSelected
                            ? 'bg-[#0F766E]/20 text-[#2DD4BF] border-[#2DD4BF]/40'
                            : 'bg-[#0B1220] text-slate-300 border-slate-800'
                        }`}
                      >
                        <ParentIcon className="w-5 h-5" />
                      </div>

                      {isClassified ? (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase font-semibold px-2.5 py-1 rounded-full bg-[#0B1220] border border-slate-700 text-slate-300 tracking-wider">
                          <Lock className="w-3 h-3 text-slate-400" />
                          <span>Classified Scope</span>
                        </span>
                      ) : (
                        <span
                          className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase font-semibold px-2.5 py-1 rounded-full border tracking-wider transition-colors ${
                            isSelected
                              ? 'bg-[#2DD4BF]/10 text-[#2DD4BF] border-[#2DD4BF]/35'
                              : 'bg-[#0B1220] text-slate-400 border-slate-800'
                          }`}
                        >
                          <span>{subCount} Focus Areas</span>
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      )}
                    </div>

                    <h3 className="font-heading text-lg font-bold tracking-tight text-white leading-snug">
                      {vertical.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {vertical.description}
                    </p>
                  </button>

                  {/* Mobile Inline Accordion */}
                  <div className="lg:hidden">
                    <AnimatePresence>
                      {isSelected && (
                        <motion.div
                          key={`mobile-panel-${vertical.id}`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden mt-3 mb-2"
                        >
                          {renderDetailPanel(vertical)}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column (Desktop Sticky Detail Panel) */}
          <div className="hidden lg:block lg:col-span-7 sticky top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedVertical.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                {renderDetailPanel(selectedVertical)}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
