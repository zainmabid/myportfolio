import React, { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp, FileCheck2 } from 'lucide-react';
import { PORTFOLIO_DATA, BadgeGroup, VerifiedBadge } from '@/data/content';
import { BarcodeDivider } from './Barcode';

export interface DossierBadgeItem {
  id: string;
  image: string;
  label: string;
  group: VerifiedBadge['group'];
}

const FILTER_GROUPS: BadgeGroup[] = [
  'All',
  'Cisco Networking Academy',
  'Cloud, Security & Agile',
  'Credly (PMI & IBM)',
  'Google Cloud & Gemini',
  'Internet Society (ISOC)'
];

const INITIAL_VISIBLE_COUNT = 16;

interface BadgeTileProps {
  badge: DossierBadgeItem;
}

const BadgeTile: React.FC<BadgeTileProps> = ({ badge }) => (
  <div
    title={badge.label}
    className="group flex flex-col items-center justify-center text-center px-4 sm:px-5 py-7 rounded-2xl bg-slate-50/50 border border-slate-200/70 hover:bg-white hover:border-slate-300/90 hover:-translate-y-1 hover:shadow-md transition-all duration-200"
  >
    <div className="h-20 w-20 flex items-center justify-center shrink-0">
      <img
        src={badge.image}
        alt={badge.label}
        className="h-20 w-20 object-contain transition-transform duration-200 group-hover:scale-105"
        loading="lazy"
      />
    </div>
    <p className="mt-4 w-full text-center text-xs sm:text-[13px] font-medium tracking-[-0.01em] text-[#1A1A1A] truncate">
      {badge.label}
    </p>
  </div>
);

export const GoogleBadges: React.FC = () => {
  const { badges } = PORTFOLIO_DATA;
  const [selectedGroup, setSelectedGroup] = useState<BadgeGroup>('All');
  const [showAll, setShowAll] = useState(false);

  // Modular, array-driven badge list for easy additions
  const badgeItems: DossierBadgeItem[] = useMemo(
    () =>
      badges.map((b) => ({
        id: b.id,
        image: b.image,
        label: b.shortLabel || b.title,
        group: b.group
      })),
    [badges]
  );

  const filteredBadges = useMemo(() => {
    if (selectedGroup === 'All') return badgeItems;
    return badgeItems.filter((b) => b.group === selectedGroup);
  }, [badgeItems, selectedGroup]);

  const visibleBadges = showAll
    ? filteredBadges
    : filteredBadges.slice(0, INITIAL_VISIBLE_COUNT);
  const hasMore = filteredBadges.length > INITIAL_VISIBLE_COUNT;

  return (
    <section
      id="badges"
      data-section-theme="light"
      className="py-28 sm:py-36 border-b border-[#E2E8F0] bg-[#FBFBFA]"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
        {/* Section Header */}
        <div className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2E8F0] font-mono text-[11px] uppercase tracking-wider text-[#1A1A1A] mb-3 shadow-xs">
            [ 06 // CREDENTIALS &amp; BADGES ({badgeItems.length}) ]
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-[#1A1A1A]">
            Credentials &amp; Digital Badges
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            Verified technical badges across cybersecurity, data analytics, cloud architecture, agile delivery, and digital governance.
          </p>
        </div>

        {/* Minimalist Category Filter Row */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-5 border-b border-[#E2E8F0]">
          {FILTER_GROUPS.map((group) => {
            const count =
              group === 'All'
                ? badgeItems.length
                : badgeItems.filter((b) => b.group === group).length;
            const isSelected = selectedGroup === group;

            return (
              <button
                key={group}
                onClick={() => {
                  setSelectedGroup(group);
                  setShowAll(false);
                }}
                className={`font-mono text-xs px-3 py-1.5 rounded-lg border transition-all duration-150 flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-[#0F172A] text-white border-[#0F172A] font-semibold shadow-xs'
                    : 'bg-white text-slate-600 border-[#E2E8F0] hover:border-slate-300 hover:text-[#1A1A1A]'
                }`}
              >
                <span>{group}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected
                      ? 'bg-white/20 text-white font-semibold'
                      : 'bg-slate-100 text-slate-500 font-medium'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Clean Minimalist 4-Col Desktop / 2-Col Mobile Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleBadges.map((badge) => (
            <BadgeTile key={badge.id} badge={badge} />
          ))}
        </div>

        {/* Show All / Show Less Toggle */}
        {hasMore && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#1A1A1A] font-mono text-xs uppercase tracking-wider font-semibold border border-[#E2E8F0] hover:border-slate-400 transition-all shadow-xs cursor-pointer"
            >
              <span>
                {showAll
                  ? 'Show Less'
                  : `View All Badges (${filteredBadges.length})`}
              </span>
              {showAll ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        )}

        {/* Structural Divider & Placeholder Slot for Formal Certificates */}
        <div className="mt-20 pt-14 border-t border-[#E2E8F0]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#475569] font-semibold">
                CERTIFICATES &amp; ACCREDITATIONS
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#1A1A1A] mt-1">
                Formal Certificates &amp; Executive Accreditations
              </h3>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              DOSSIER // MODULE READY
            </span>
          </div>

          <div
            id="certificates-accreditations-slot"
            className="rounded-2xl border border-dashed border-slate-300/90 bg-slate-50/50 px-6 py-10 flex flex-col items-center justify-center text-center"
          >
            <div className="w-10 h-10 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center text-slate-500 mb-3 shadow-2xs">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <p className="font-mono text-xs uppercase tracking-wider font-semibold text-[#1A1A1A]">
              CERTIFICATES &amp; ACCREDITATIONS
            </p>
            <p className="mt-1.5 text-sm text-[#475569] max-w-md">
              Dedicated dossier slot prepared for formal institutional certificates and executive accreditations.
            </p>
          </div>
        </div>

        <BarcodeDivider label="SECTION // 06-07" />
      </div>
    </section>
  );
};
