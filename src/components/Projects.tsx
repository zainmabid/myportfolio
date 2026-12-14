import React, { useState, lazy, Suspense } from 'react';
import { Cpu, Shield, Server, FileCheck, ArrowUpRight, Briefcase } from 'lucide-react';
import { PORTFOLIO_DATA, PillarItem, Project } from '@/data/content';

const ProjectModal = lazy(() =>
  import('./ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

export const Projects: React.FC = () => {
  const { pillars, projects } = PORTFOLIO_DATA;
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const getPillarIcon = (number: string) => {
    switch (number) {
      case '01':
        return <Cpu className="w-5 h-5 text-[#2DD4BF]" />;
      case '02':
        return <Shield className="w-5 h-5 text-[#2DD4BF]" />;
      case '03':
        return <Server className="w-5 h-5 text-[#2DD4BF]" />;
      case '04':
        return <FileCheck className="w-5 h-5 text-[#2DD4BF]" />;
      default:
        return <Cpu className="w-5 h-5 text-[#2DD4BF]" />;
    }
  };

  const getPillarFooterTag = (number: string) => {
    switch (number) {
      case '01':
        return 'Real-Time Automation';
      case '02':
        return 'High-Security & GovTech';
      case '03':
        return 'Scalable ERP Suites';
      case '04':
        return 'PPRA & UNGM Vetting';
      default:
        return 'Strategic Architecture';
    }
  };

  return (
    <section
      id="work"
      data-section-theme="dark"
      className="py-24 sm:py-32 border-b border-slate-800 bg-[#0F172A] text-white"
    >
      <div id="expertise" className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 text-left scroll-mt-24">
        {/* Section Heading */}
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="w-5 h-[2px] bg-[#2DD4BF] rounded-full" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2DD4BF] font-semibold">
              03 — Expertise &amp; Case Studies
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.02em] text-white leading-tight">
            Core Pillars of Expertise
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Bridging operational factory floor hardware, mission-critical GovTech deployments, enterprise ERP suites, and competitive public procurement.
          </p>
        </div>

        {/* PART 1: 4 Strategic Expertise Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 items-stretch">
          {pillars.map((pillar: PillarItem) => (
            <article
              key={pillar.id}
              className="group relative flex flex-col justify-between p-7 sm:p-8 rounded-2xl border border-slate-800 bg-[#131B2E] hover:border-slate-600 hover:shadow-xl transition-all duration-200 shadow-md"
            >
              <div>
                {/* Top Row: Clean Editorial Pillar Label & Icon */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] uppercase font-semibold px-2.5 py-1 rounded-full bg-[#0B1220] border border-slate-700 text-[#2DD4BF] tracking-wider">
                      Pillar {pillar.number}
                    </span>
                    <span className="font-mono text-[10px] uppercase font-medium px-2.5 py-1 rounded-full bg-slate-800/80 border border-slate-700/70 text-slate-300 tracking-wider">
                      {pillar.tag}
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-xl bg-[#0B1220] border border-slate-700/80 flex items-center justify-center shrink-0 group-hover:border-[#2DD4BF]/50 transition-colors">
                    {getPillarIcon(pillar.number)}
                  </div>
                </div>

                {/* Pillar Title */}
                <div className="mb-5 pb-4 border-b border-slate-800">
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-[-0.02em] leading-snug">
                    {pillar.title}
                  </h3>
                </div>

                {/* Points */}
                <div className="space-y-4">
                  {pillar.points.map((point, idx) => (
                    <div key={idx} className="text-sm leading-relaxed">
                      <span className="font-subheading font-semibold text-white block mb-1">
                        {point.title}
                      </span>
                      <p className="text-slate-300 font-normal leading-relaxed pl-3 border-l-2 border-slate-700">
                        {point.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-7 pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
                <span className="text-[10px] uppercase tracking-wider text-slate-400">
                  Domain Focus
                </span>
                <span className="text-slate-200 font-semibold text-[11px] tracking-wide">
                  {getPillarFooterTag(pillar.number)}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* PART 2: Featured Case Studies (Surfacing All 4 Existing Real Case Studies) */}
        <div id="case-studies" className="mt-20 pt-16 border-t border-slate-800 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 mb-2.5">
                <Briefcase className="w-3.5 h-3.5 text-[#2DD4BF]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2DD4BF] font-semibold">
                  Selected Implementations
                </span>
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-white">
                Featured Case Studies
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                Select any implementation below to inspect the operational challenge, engineered solution, hardware deployed, and deliverables.
              </p>
            </div>
            <span className="font-mono text-xs text-slate-400 shrink-0">
              {projects.length} Verified Engagements
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 items-stretch">
            {projects.map((project, idx) => (
              <button
                type="button"
                key={project.id}
                onClick={() => setActiveProject(project)}
                className="group relative flex flex-col justify-between p-7 sm:p-8 rounded-2xl border border-slate-800 bg-[#131B2E] hover:bg-[#162036] hover:border-[#2DD4BF]/50 hover:-translate-y-0.5 hover:shadow-2xl transition-all duration-200 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2DD4BF]"
              >
                <div>
                  {/* Top Meta Row: Case Number & Industry */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono text-[10px] uppercase font-semibold px-2.5 py-1 rounded-full bg-[#0B1220] border border-slate-700 text-slate-300 tracking-wider">
                      {project.industry}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Client & Project Title */}
                  {project.client && (
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#2DD4BF] font-semibold mb-1">
                      {project.client}
                    </div>
                  )}
                  <h4 className="font-heading text-xl font-bold text-white tracking-[-0.015em] leading-snug group-hover:text-white transition-colors">
                    {project.title}
                  </h4>

                  {/* Challenge & Solution Preview from Existing Case Study Data */}
                  <div className="mt-5 space-y-3.5 pt-4 border-t border-slate-800">
                    {project.fullCaseStudy?.challenge && (
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 font-semibold block mb-1">
                          Challenge
                        </span>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-2">
                          {project.fullCaseStudy.challenge}
                        </p>
                      </div>
                    )}

                    {project.fullCaseStudy?.solution && (
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 font-semibold block mb-1">
                          Solution
                        </span>
                        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed line-clamp-2">
                          {project.fullCaseStudy.solution}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Action Row */}
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#0B1220] text-slate-400 border border-slate-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#2DD4BF] group-hover:text-white transition-colors shrink-0">
                    <span>View Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lazy-Loaded ProjectModal (Only fetched when a case study is clicked) */}
      {activeProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        </Suspense>
      )}
    </section>
  );
};
