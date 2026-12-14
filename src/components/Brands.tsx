import React, { useMemo } from 'react';
import { PORTFOLIO_DATA, Brand } from '@/data/content';

const ENGAGEMENT_CLASSIFICATIONS = [
  'Direct Engagements',
  'Employer-Led Project Engagements',
  'Institutional Collaborations'
];

export const Brands: React.FC = () => {
  const { brands } = PORTFOLIO_DATA;

  // Categorize into 3 balanced rows:
  // Row 2 (Center): 1:1 square/circular/crest logos
  // Row 1 & 3: Wide/rectangular logos
  const { row1, row2, row3 } = useMemo(() => {
    const centerSquareIds = new Set([
      'unilever',
      'shell',
      'fauji-foods',
      'beaconhouse',
      'shaukat-khanum',
      'dwatson',
      'qau',
      'iiui',
      'paf-iast',
      'paf-hospital',
      'davis-pharma',
      'colgate-palmolive',
      'daewoo-fastex',
      'daewoo-express',
      'kohinoor-mills',
      'cpec',
      'capital-smart-city',
      'mashmoom'
    ]);

    const row1Ids = new Set([
      'diamond-paints',
      'ptcl',
      'stza',
      'nippon-paint',
      'orient',
      'bata',
      'abhi',
      'fao',
      'unodc',
      'sazgar',
      'outfitters',
      'cass',
      'sitara-textile',
      'parkview-city',
      'telenor',
      'ufone',
      'elo',
      'bebejan'
    ]);

    const r1: Brand[] = [];
    const r2: Brand[] = [];
    const r3: Brand[] = [];

    brands.forEach((brand) => {
      if (centerSquareIds.has(brand.id)) {
        r2.push(brand);
      } else if (row1Ids.has(brand.id)) {
        r1.push(brand);
      } else {
        r3.push(brand);
      }
    });

    return { row1: r1, row2: r2, row3: r3 };
  }, [brands]);

  return (
    <section
      id="footprint"
      data-section-theme="dark"
      className="py-24 sm:py-32 border-b border-slate-800 bg-[#0B1220] overflow-hidden"
    >
      {/* Section Header */}
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-14 text-left">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-5 h-[2px] bg-[#2DD4BF] rounded-full" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2DD4BF] font-semibold">
                01 — Professional Footprint
              </span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-white leading-tight">
              Professional Footprint &amp; Engagements
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Organizations supported across {brands.length} enterprise, public-sector, and international engagements—spanning independent advisory, employer-led delivery teams, and institutional collaborations.
            </p>
          </div>

          {/* Transparent Engagement Scope Classification */}
          <div className="flex flex-wrap gap-2 lg:justify-end lg:max-w-sm">
            {ENGAGEMENT_CLASSIFICATIONS.map((label) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#131B2E] border border-slate-800 font-mono text-[10px] uppercase tracking-wider text-slate-300"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF]" aria-hidden="true" />
                <span>{label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Calm 3-Row Infinite Marquee Ticker (Pauses on Hover & Respects prefers-reduced-motion) */}
      <div className="marquee-mask relative w-full overflow-hidden space-y-3.5 sm:space-y-4 py-2">
        {/* Line 1: Wide Logos */}
        <div className="flex overflow-hidden">
          <div className="animate-marquee-right flex items-center gap-3.5 sm:gap-5 pr-3.5 sm:pr-5">
            {[...row1, ...row1].map((brand, idx) => (
              <div
                key={`r1-${brand.id}-${idx}`}
                title={`${brand.name} — ${brand.descriptor}`}
                className="h-14 sm:h-18 min-w-[132px] sm:min-w-[168px] max-w-[205px] px-4 py-2 rounded-xl bg-white/95 border border-slate-200/90 shadow-xs flex items-center justify-center transition-all duration-200 hover:bg-white hover:shadow-md shrink-0 cursor-default"
              >
                {brand.logo && (
                  <img
                    src={brand.logo}
                    alt={`${brand.name} — Enterprise Engagement with Zain M. Abid`}
                    className="h-9 sm:h-11 w-auto max-w-[90%] object-contain"
                    loading="lazy"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Line 2 (Center): Square/Crest Logos */}
        <div className="flex overflow-hidden">
          <div className="animate-marquee-left flex items-center gap-3.5 sm:gap-5 pr-3.5 sm:pr-5">
            {[...row2, ...row2].map((brand, idx) => (
              <div
                key={`r2-${brand.id}-${idx}`}
                title={`${brand.name} — ${brand.descriptor}`}
                className="h-14 sm:h-18 w-14 sm:w-18 rounded-xl bg-white/95 border border-slate-200/90 shadow-xs flex items-center justify-center transition-all duration-200 hover:bg-white hover:shadow-md shrink-0 p-2 cursor-default"
              >
                {brand.logo && (
                  <img
                    src={brand.logo}
                    alt={`${brand.name} — Enterprise Engagement with Zain M. Abid`}
                    className="h-10 sm:h-13 w-auto max-w-full object-contain"
                    loading="lazy"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Line 3: Wide Logos */}
        <div className="flex overflow-hidden">
          <div className="animate-marquee-right flex items-center gap-3.5 sm:gap-5 pr-3.5 sm:pr-5">
            {[...row3, ...row3].map((brand, idx) => (
              <div
                key={`r3-${brand.id}-${idx}`}
                title={`${brand.name} — ${brand.descriptor}`}
                className="h-14 sm:h-18 min-w-[132px] sm:min-w-[168px] max-w-[205px] px-4 py-2 rounded-xl bg-white/95 border border-slate-200/90 shadow-xs flex items-center justify-center transition-all duration-200 hover:bg-white hover:shadow-md shrink-0 cursor-default"
              >
                {brand.logo && (
                  <img
                    src={brand.logo}
                    alt={`${brand.name} — Enterprise Engagement with Zain M. Abid`}
                    className="h-9 sm:h-11 w-auto max-w-[90%] object-contain"
                    loading="lazy"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle Clarifying Footnote */}
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <p className="font-mono text-[11px] text-slate-400 text-left">
          Logos represent organizations served via direct advisory, employer-led enterprise projects, and institutional collaborations. Trademarks belong to their respective owners.
        </p>
      </div>
    </section>
  );
};
