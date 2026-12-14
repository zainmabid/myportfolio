import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  ExternalLink,
  Search,
  LayoutGrid,
  Columns,
  Calendar,
  ShieldCheck,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Layers,
  CheckCircle2
} from 'lucide-react';
import { CertificationGroup, CertificationItem } from '@/data/content';
import { CERTIFICATIONS_DATA } from '@/data/certifications';

const FILTER_GROUPS: CertificationGroup[] = [
  'All',
  'Business and project',
  'Cloud, network and security',
  'Sales and marketing'
];

const FLAGSHIP_CREDENTIALS = [
  {
    title: 'PMP®',
    subtitle: 'Project Management Institute',
    href: '/certifications/PMP-Zain%20Mashhood%20Abid.pdf'
  },
  {
    title: 'Certified ScrumMaster (CSM®)',
    subtitle: 'Scrum Alliance',
    href: '/certifications/Certified%20ScrumMaster_SCRUM%20ALLIANCE.pdf'
  },
  {
    title: 'Scrum@Scale® Practitioner',
    subtitle: 'Scrum@Scale',
    href: '/certifications/Certified_Scrum_at_Scale_Practitioner.pdf'
  },
  {
    title: 'UNIDO Industry 4.0',
    subtitle: 'United Nations (UNIDO)',
    href: '/certifications/Industry%204.0%20-%20UNIDO.pdf'
  },
  {
    title: 'Smart Manufacturing & Industry 4.0',
    subtitle: 'UNIDO & AIM Global',
    href: '/certifications/Smart%20Manufacturing%20and%20Industry%204.0%20-%20UNIDO.pdf'
  }
];

export const Certifications: React.FC = () => {
  const certifications = CERTIFICATIONS_DATA;
  const [selectedGroup, setSelectedGroup] = useState<CertificationGroup>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'inspector'>('grid');
  const [showAll, setShowAll] = useState(false);

  const filteredItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const filtered = certifications.filter((item) => {
      if (selectedGroup !== 'All' && item.group !== selectedGroup) {
        return false;
      }
      if (q) {
        return (
          item.title.toLowerCase().includes(q) ||
          item.issuer.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
        );
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      const yearA = parseInt(a.year || '0', 10);
      const yearB = parseInt(b.year || '0', 10);
      if (yearB !== yearA) {
        return yearB - yearA;
      }
      return 0;
    });
  }, [certifications, selectedGroup, searchQuery]);

  const [selectedId, setSelectedId] = useState<string>(
    filteredItems[0]?.id || certifications[0]?.id || ''
  );

  const activeCert: CertificationItem =
    filteredItems.find((c) => c.id === selectedId) || filteredItems[0] || certifications[0];
  const activeIdx = filteredItems.findIndex((c) => c.id === activeCert?.id);

  const getVerificationLabel = (url?: string) => {
    if (!url) return 'Verified Record';
    if (url.includes('linkedin.com')) return 'Verify on LinkedIn';
    if (url.includes('coursera.org')) return 'Verify on Coursera';
    if (url.includes('scrumstudy.com')) return 'Verify on SCRUMstudy';
    if (url.includes('credly.com')) return 'Verify on Credly';
    if (url.includes('fortinet.com')) return 'Verify on Fortinet';
    return 'View Certificate';
  };

  const visibleGridItems = showAll ? filteredItems : filteredItems.slice(0, 12);
  const hasMoreThanLimit = filteredItems.length > 12;

  return (
    <section
      id="credentials"
      data-section-theme="light"
      className="py-24 sm:py-32 border-b border-[#E2E8F0] bg-[#FBFBFA] text-[#1A1A1A]"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="w-5 h-[2px] bg-[#0F766E] rounded-full" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0F766E] font-semibold">
              07 — Certifications &amp; Credentials ({certifications.length})
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-[#0F172A] leading-tight">
            Accredited Certifications &amp; Training
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            Verified professional designations alongside formal institutional certificates and continuing education across project management, Industry 4.0, cloud systems, and cybersecurity.
          </p>
        </div>

        {/* Flagship Verified Credentials Highlight Strip */}
        <div className="mb-10 p-5 sm:p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs">
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#0F766E] font-semibold mb-4 flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Key Verified Credentials &amp; Industry 4.0 Accreditations</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {FLAGSHIP_CREDENTIALS.map((cred) => (
              <a
                key={cred.title}
                href={cred.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-3.5 rounded-xl bg-[#FBFBFA] border border-[#E2E8F0] hover:border-[#0F766E]/50 hover:bg-white transition-all flex flex-col justify-between"
              >
                <div className="font-heading text-sm font-bold text-[#0F172A] leading-snug group-hover:text-[#0F766E] transition-colors">
                  {cred.title}
                </div>
                <div className="mt-2 flex items-center justify-between gap-2 text-[11px] font-mono text-[#475569]">
                  <span className="truncate">{cred.subtitle}</span>
                  <ExternalLink className="w-3 h-3 text-[#0F766E] shrink-0" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Filter & Controls Bar */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8 pb-5 border-b border-[#E2E8F0]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[#475569] mr-1 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#0F766E]" />
              <span>Category:</span>
            </span>
            {FILTER_GROUPS.map((group) => {
              const isActive = selectedGroup === group;
              const count =
                group === 'All'
                  ? certifications.length
                  : certifications.filter((c) => c.group === group).length;

              return (
                <button
                  type="button"
                  key={group}
                  onClick={() => {
                    setSelectedGroup(group);
                    setShowAll(false);
                    const firstOfGroup =
                      group === 'All'
                        ? certifications[0]
                        : certifications.find((c) => c.group === group);
                    if (firstOfGroup) setSelectedId(firstOfGroup.id);
                  }}
                  className={`font-mono text-xs px-3 py-1.5 rounded-lg border transition-all duration-150 flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-[#0F172A] text-white border-[#0F172A] font-semibold shadow-xs'
                      : 'bg-white text-[#475569] border-[#E2E8F0] hover:border-slate-300 hover:text-[#0F172A]'
                  }`}
                >
                  <span>{group}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                      isActive
                        ? 'bg-[#2DD4BF]/20 text-[#2DD4BF] font-semibold'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-60">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search certificates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white border border-[#E2E8F0] text-xs text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-[#0F766E] shadow-2xs"
              />
            </div>

            <div className="flex items-center p-1 rounded-lg bg-white border border-[#E2E8F0] shadow-2xs shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#0F172A] text-[#2DD4BF]'
                    : 'text-slate-400 hover:text-[#0F172A]'
                }`}
                title="Grid View"
                aria-label="Grid View"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('inspector')}
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'inspector'
                    ? 'bg-[#0F172A] text-[#2DD4BF]'
                    : 'text-slate-400 hover:text-[#0F172A]'
                }`}
                title="Inspector View"
                aria-label="Inspector View"
              >
                <Columns className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* VIEW 1: EXECUTIVE GRID */}
        {viewMode === 'grid' ? (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {visibleGridItems.map((item) => (
                <div
                  key={item.id}
                  className="p-5 sm:p-6 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-[#2DD4BF]/45 hover:shadow-xl transition-all duration-200 shadow-md flex flex-col justify-between group text-left overflow-hidden text-white"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5 pb-2.5 border-b border-slate-800 min-w-0">
                      {item.issuerLogo ? (
                        <div className="h-9 sm:h-10 px-2 py-1 rounded-lg bg-white border border-slate-200 flex items-center justify-center shadow-xs min-w-0 max-w-[125px] sm:max-w-[140px]">
                          <img
                            src={item.issuerLogo}
                            alt={`${item.issuer} logo`}
                            className="max-h-6 sm:max-h-7 w-auto max-w-full object-contain transition-transform group-hover:scale-105 duration-200"
                            loading="lazy"
                          />
                        </div>
                      ) : (
                        <div className="h-9 sm:h-10 px-2.5 py-1 rounded-lg bg-[#131B2E] border border-slate-700 flex items-center min-w-0 max-w-[140px]">
                          <span className="font-mono text-[10px] uppercase font-semibold tracking-wider text-slate-200 truncate">
                            {item.issuer}
                          </span>
                        </div>
                      )}

                      {item.year && (
                        <span className="font-mono text-[10px] font-semibold text-slate-300 px-2 py-0.5 rounded-md bg-[#131B2E] border border-slate-700 whitespace-nowrap shrink-0 ml-auto">
                          {item.year}
                        </span>
                      )}
                    </div>

                    {item.issuerLogo && (
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 font-semibold mb-1 truncate">
                        {item.issuer}
                      </div>
                    )}

                    <h3 className="font-subheading text-sm sm:text-[15px] font-semibold tracking-tight text-white leading-snug">
                      {item.title}
                    </h3>
                  </div>

                  <div className="pt-3.5 mt-4 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-[10px] uppercase text-slate-400 truncate max-w-[120px]">
                      {item.group}
                    </span>

                    {item.credentialUrl ? (
                      <a
                        href={item.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[#2DD4BF] hover:text-white font-semibold transition-colors whitespace-nowrap shrink-0"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                        <span>View</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">
                        <ShieldCheck className="w-3 h-3" />
                        <span>On File</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {hasMoreThanLimit && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll(!showAll)}
                  className="px-6 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white font-mono text-xs uppercase tracking-wider font-semibold transition-all shadow-sm cursor-pointer flex items-center gap-2"
                >
                  <span>
                    {showAll
                      ? 'Show Fewer Certificates'
                      : `View All Certificates (${filteredItems.length})`}
                  </span>
                  {showAll ? (
                    <ChevronUp className="w-4 h-4 text-[#2DD4BF]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#2DD4BF]" />
                  )}
                </button>
              </div>
            )}
          </div>
        ) : (
          /* VIEW 2: EXECUTIVE INSPECTOR CONSOLE */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            <div className="lg:col-span-5 space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#475569] pb-2 mb-2 border-b border-[#E2E8F0] flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-semibold text-[#0F172A]">
                  <Award className="w-3.5 h-3.5 text-[#0F766E]" />
                  <span>Certificates ({filteredItems.length})</span>
                </span>
                <span className="text-[10px] text-slate-500">
                  {activeIdx + 1} of {filteredItems.length}
                </span>
              </div>

              <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
                {filteredItems.map((item) => {
                  const isActive = item.id === activeCert.id;

                  return (
                    <button
                      type="button"
                      key={item.id}
                      onMouseEnter={() => setSelectedId(item.id)}
                      onClick={() => setSelectedId(item.id)}
                      className={`relative w-full text-left p-3.5 rounded-xl border transition-all duration-150 group cursor-pointer block ${
                        isActive
                          ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-md'
                          : 'bg-white hover:bg-slate-50 border-[#E2E8F0] hover:border-slate-300 text-[#0F172A]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span
                          className={`font-mono text-[10px] uppercase font-semibold tracking-wider truncate max-w-[180px] ${
                            isActive ? 'text-[#2DD4BF]' : 'text-[#0F766E]'
                          }`}
                        >
                          {item.group}
                        </span>
                        {item.year && (
                          <span
                            className={`font-mono text-[10px] shrink-0 flex items-center gap-1 ${
                              isActive ? 'text-slate-400' : 'text-slate-500'
                            }`}
                          >
                            <Calendar className="w-2.5 h-2.5" />
                            {item.year}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        {item.issuerLogo ? (
                          <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 p-1 shrink-0 flex items-center justify-center overflow-hidden">
                            <img
                              src={item.issuerLogo}
                              alt={item.issuer}
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        ) : (
                          <div className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center font-mono text-xs font-bold text-slate-700 shrink-0">
                            {item.issuer.slice(0, 2).toUpperCase()}
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <div
                            className={`font-subheading text-xs sm:text-sm font-semibold leading-tight truncate ${
                              isActive ? 'text-white' : 'text-[#0F172A]'
                            }`}
                          >
                            {item.title}
                          </div>
                          <div
                            className={`font-mono text-[10px] uppercase tracking-wider truncate mt-0.5 ${
                              isActive ? 'text-slate-400' : 'text-[#475569]'
                            }`}
                          >
                            {item.issuer}
                          </div>
                        </div>

                        <ChevronRight
                          className={`w-4 h-4 shrink-0 transition-transform ${
                            isActive
                              ? 'text-[#2DD4BF] translate-x-0.5'
                              : 'opacity-0 group-hover:opacity-60 text-slate-400'
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 sticky top-24">
              <div className="relative rounded-2xl border border-slate-800 bg-[#0F172A] shadow-xl overflow-hidden min-h-[440px] text-white">
                <div className="px-6 py-3.5 border-b border-slate-800 bg-[#0B1220] flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#2DD4BF]" />
                    <span>Certificate #{activeIdx + 1}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#2DD4BF] font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified Record</span>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCert.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="p-6 sm:p-8"
                  >
                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-6 border-b border-slate-800">
                      <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white border border-slate-200 p-3 flex items-center justify-center shadow-md shrink-0">
                        {activeCert.issuerLogo ? (
                          <img
                            src={activeCert.issuerLogo}
                            alt={activeCert.issuer}
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <div className="font-heading font-bold text-lg text-[#0F172A] text-center">
                            {activeCert.issuer}
                          </div>
                        )}
                      </div>

                      <div className="flex-1 text-center sm:text-left min-w-0">
                        {activeCert.year && (
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#131B2E] border border-slate-700 font-mono text-[10px] uppercase tracking-wider text-slate-300 font-semibold mb-2">
                            <Calendar className="w-3 h-3 text-[#2DD4BF]" />
                            {activeCert.year}
                          </div>
                        )}

                        <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-white leading-snug">
                          {activeCert.title}
                        </h3>

                        <div className="font-mono text-xs uppercase tracking-wider text-slate-300 font-semibold mt-1.5">
                          {activeCert.issuer}
                        </div>

                        <div className="mt-3 inline-block font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#131B2E] border border-slate-700 text-[#2DD4BF] font-medium">
                          {activeCert.group}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                        <span className="font-mono text-xs text-slate-300">
                          Issued by {activeCert.issuer}
                        </span>
                      </div>

                      {activeCert.credentialUrl ? (
                        <a
                          href={activeCert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#2DD4BF] hover:bg-[#5EEAD4] text-[#0B1220] font-mono text-xs font-bold transition-all shadow-md shrink-0"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>{getVerificationLabel(activeCert.credentialUrl)}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#131B2E] text-slate-300 font-mono text-xs">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#2DD4BF]" />
                          <span>Institutional Record</span>
                        </span>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        )}

        {filteredItems.length === 0 && (
          <div className="text-center py-12 bg-white border border-[#E2E8F0] rounded-2xl">
            <Award className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <p className="font-heading font-bold text-sm text-[#0F172A]">No matching certificates found</p>
            <p className="font-mono text-xs text-[#475569] mt-1">
              Reset your search query or category filter.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
