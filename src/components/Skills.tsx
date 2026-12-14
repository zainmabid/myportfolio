import React, { useState, useMemo } from 'react';
import {
  Search,
  Radio,
  Network,
  Layers,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { PORTFOLIO_DATA, SkillGroup } from '@/data/content';

const GROUP_META: Record<
  string,
  {
    icon: React.ElementType;
    tier: string;
    ecosystem: string;
  }
> = {
  'autoid-hardware': {
    icon: Radio,
    tier: 'Physical Edge & RF Physics',
    ecosystem: 'Zebra • Impinj • Alien • Chainway'
  },
  'systems-integration': {
    icon: Network,
    tier: 'Middleware & ERP Integration',
    ecosystem: 'REST APIs • Webhooks • SQL • Linux'
  },
  'consulting-delivery': {
    icon: Layers,
    tier: 'Strategic Governance & Delivery',
    ecosystem: 'Turnkey Rollouts • Process Audits'
  }
};

export const Skills: React.FC = () => {
  const { skillGroups } = PORTFOLIO_DATA;
  const [selectedPillar, setSelectedPillar] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const totalSkillsCount = useMemo(
    () => skillGroups.reduce((acc, g) => acc + g.skills.length, 0),
    [skillGroups]
  );

  const filteredGroups = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return skillGroups
      .filter((group) => selectedPillar === 'all' || group.id === selectedPillar)
      .filter((group) => {
        if (!q) return true;
        return (
          group.category.toLowerCase().includes(q) ||
          group.coreFocus.toLowerCase().includes(q) ||
          group.skills.some((s) => s.toLowerCase().includes(q))
        );
      });
  }, [skillGroups, selectedPillar, searchQuery]);

  return (
    <section
      id="skills"
      data-section-theme="dark"
      className="py-24 sm:py-32 border-b border-slate-800 bg-[#0B1220] text-white"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
        {/* Section Heading & Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-5 h-[2px] bg-[#2DD4BF] rounded-full" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2DD4BF] font-semibold">
                06 — Skills &amp; Capabilities ({totalSkillsCount})
              </span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-white leading-tight">
              Capabilities &amp; Engineering Stack
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              Hands-on capability across Auto-ID hardware, enterprise middleware, systems integration, and executive project governance.
            </p>
          </div>

          <div className="relative w-full sm:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Filter skills & protocols..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[#131B2E] border border-slate-800 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#2DD4BF]/60"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-5 border-b border-slate-800">
          <button
            type="button"
            onClick={() => setSelectedPillar('all')}
            className={`font-mono text-xs px-3.5 py-1.5 rounded-lg border transition-all duration-150 flex items-center gap-1.5 cursor-pointer ${
              selectedPillar === 'all'
                ? 'bg-[#2DD4BF] text-[#0B1220] border-[#2DD4BF] font-bold'
                : 'bg-[#131B2E] text-slate-300 border-slate-800 hover:border-slate-600 hover:text-white'
            }`}
          >
            <span>All Capabilities</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                selectedPillar === 'all'
                  ? 'bg-[#0B1220]/15 text-[#0B1220] font-bold'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {totalSkillsCount}
            </span>
          </button>

          {skillGroups.map((group) => {
            const isSelected = selectedPillar === group.id;
            return (
              <button
                type="button"
                key={group.id}
                onClick={() => setSelectedPillar(group.id)}
                className={`font-mono text-xs px-3.5 py-1.5 rounded-lg border transition-all duration-150 flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-[#2DD4BF] text-[#0B1220] border-[#2DD4BF] font-bold'
                    : 'bg-[#131B2E] text-slate-300 border-slate-800 hover:border-slate-600 hover:text-white'
                }`}
              >
                <span>{group.category.split('&')[0].trim()}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected
                      ? 'bg-[#0B1220]/15 text-[#0B1220] font-bold'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {group.skills.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3 Executive Capability Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {filteredGroups.map((group: SkillGroup, idx: number) => {
            const meta = GROUP_META[group.id] || GROUP_META['autoid-hardware'];
            const Icon = meta.icon;

            return (
              <div
                key={group.id}
                className="group relative rounded-2xl bg-[#131B2E] border border-slate-800 hover:border-slate-600 p-7 flex flex-col justify-between shadow-lg transition-all duration-200 text-left"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#0B1220] border border-slate-700/80 flex items-center justify-center text-[#2DD4BF]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[10px] uppercase font-semibold px-2.5 py-1 rounded-full bg-[#0B1220] border border-slate-700 text-[#2DD4BF] tracking-wider">
                      Domain 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold tracking-tight text-white leading-snug">
                    {group.category}
                  </h3>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mt-1 mb-4">
                    {meta.tier}
                  </div>

                  <div className="p-4 rounded-xl bg-[#0B1220] border border-slate-800 text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {group.coreFocus}
                  </div>

                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 font-semibold mb-3 flex items-center justify-between">
                      <span>Core Competencies</span>
                      <span>({group.skills.length})</span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill, sIdx) => {
                        const isMatch =
                          searchQuery.trim() !== '' &&
                          skill.toLowerCase().includes(searchQuery.toLowerCase().trim());

                        return (
                          <span
                            key={sIdx}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors select-none ${
                              isMatch
                                ? 'bg-[#2DD4BF] text-[#0B1220] font-semibold'
                                : 'bg-[#0B1220] text-slate-200 border border-slate-800 hover:border-slate-600'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                isMatch ? 'bg-[#0B1220]' : 'bg-[#2DD4BF]'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{skill}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-7 pt-4 border-t border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>Ecosystem</span>
                    <span className="text-slate-200 text-right">{meta.ecosystem}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider pt-2 border-t border-slate-800/70">
                    <span className="text-slate-400">Validation</span>
                    <span className="inline-flex items-center gap-1 text-[#2DD4BF] font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Field Proven</span>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredGroups.length === 0 && (
          <div className="text-center py-12 bg-[#131B2E] border border-slate-800 rounded-2xl">
            <Sparkles className="w-7 h-7 text-slate-400 mx-auto mb-2" />
            <p className="font-heading font-bold text-sm text-white">No matching capabilities found</p>
            <p className="font-mono text-xs text-slate-400 mt-1">
              Reset your search filter to view all capabilities.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
