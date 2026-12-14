import React, { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { BadgeGroup, VerifiedBadge } from '@/data/content';
import { BADGES_DATA } from '@/data/badges';

export interface DossierBadgeItem {
  id: string;
  image: string;
  label: string;
  group: VerifiedBadge['group'];
}

const FILTER_GROUPS: BadgeGroup[] = [
  'All',
  'CISCO Networking Academy',
  'Cloud, Security & Agile',
  'PMI & IBM',
  'Google Cloud & Gemini',
  'Internet Society (ISOC)'
];

const INITIAL_VISIBLE_COUNT = 12;

interface BadgeTileProps {
  badge: DossierBadgeItem;
}

const BadgeTile: React.FC<BadgeTileProps> = ({ badge }) => (
  <div
    title={badge.label}
    className="group flex flex-col items-center justify-between text-center p-4 sm:p-5 rounded-2xl bg-[#131B2E] border border-slate-800 hover:border-[#2DD4BF]/45 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200"
  >
    <div className="w-full aspect-square max-h-36 sm:max-h-40 rounded-xl bg-white/95 p-3 flex items-center justify-center shrink-0">
      <img
        src={badge.image}
        alt={`${badge.label} — Zain M. Abid Verified Digital Badge`}
        className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
        loading="lazy"
      />
    </div>
    <p className="mt-3.5 w-full text-center text-xs sm:text-[13px] font-medium tracking-[-0.01em] text-slate-100 truncate">
      {badge.label}
    </p>
  </div>
);

export const GoogleBadges: React.FC = () => {
  const badges = BADGES_DATA;
  const [selectedGroup, setSelectedGroup] = useState<BadgeGroup>('All');
  const [showAll, setShowAll] = useState(false);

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
      data-section-theme="dark"
      className="py-24 sm:py-32 border-b border-slate-800 bg-[#0B1220] text-white"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
        {/* Section Header */}
        <div className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="w-5 h-[2px] bg-[#2DD4BF] rounded-full" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2DD4BF] font-semibold">
              08 — Digital Badges ({badgeItems.length})
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-white leading-tight">
            Verified Digital Skill Badges
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Academy and platform-issued digital learning badges spanning cybersecurity, data analytics, cloud platforms, agile delivery, and internet governance.
          </p>
        </div>

        {/* Category Filter Row */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-5 border-b border-slate-800">
          {FILTER_GROUPS.map((group) => {
            const count =
              group === 'All'
                ? badgeItems.length
                : badgeItems.filter((b) => b.group === group).length;
            const isSelected = selectedGroup === group;

            return (
              <button
                type="button"
                key={group}
                onClick={() => {
                  setSelectedGroup(group);
                  setShowAll(false);
                }}
                className={`font-mono text-xs px-3 py-1.5 rounded-lg border transition-all duration-150 flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-[#2DD4BF] text-[#0B1220] border-[#2DD4BF] font-bold'
                    : 'bg-[#131B2E] text-slate-300 border-slate-800 hover:border-slate-600 hover:text-white'
                }`}
              >
                <span>{group}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected
                      ? 'bg-[#0B1220]/15 text-[#0B1220] font-bold'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 4-Col Desktop / 2-Col Mobile Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleBadges.map((badge) => (
            <BadgeTile key={badge.id} badge={badge} />
          ))}
        </div>

        {/* Show All / Show Less Toggle */}
        {hasMore && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#131B2E] hover:bg-slate-800 text-white font-mono text-xs uppercase tracking-wider font-semibold border border-slate-700 hover:border-[#2DD4BF]/50 transition-all cursor-pointer"
            >
              <span>
                {showAll
                  ? 'Show Less'
                  : `View All Digital Badges (${filteredBadges.length})`}
              </span>
              {showAll ? (
                <ChevronUp className="w-3.5 h-3.5 text-[#2DD4BF]" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-[#2DD4BF]" />
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
