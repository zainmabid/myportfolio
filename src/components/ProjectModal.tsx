import React, { useEffect, useRef } from 'react';
import { X, CheckCircle2, Cpu } from 'lucide-react';
import { Project } from '@/data/content';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B1220]/75 backdrop-blur-xs transition-opacity"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-white border border-[#E2E8F0] rounded-2xl shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto text-left text-[#1A1A1A]"
      >
        {/* Header Bar */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              {project.client && (
                <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0F766E]/10 border border-[#0F766E]/25 text-[#0F766E] font-semibold">
                  {project.client}
                </span>
              )}
              <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F4F4F0] border border-[#E2E8F0] text-[#475569] font-semibold">
                {project.industry}
              </span>
            </div>
            <h2
              id="modal-project-title"
              className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0F172A] leading-tight"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl border border-[#E2E8F0] hover:bg-slate-100 text-slate-500 hover:text-[#0F172A] transition-colors cursor-pointer shrink-0"
            aria-label="Close case study modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Overview Description */}
        <div className="py-5 border-b border-[#E2E8F0]">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F766E] mb-2 font-semibold">
            Scope &amp; Overview
          </h3>
          <p className="text-[#1A1A1A] text-sm sm:text-base leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Detailed Case Study (Challenge & Solution) */}
        {project.fullCaseStudy && (
          <div className="py-5 border-b border-[#E2E8F0] space-y-4">
            <div className="p-4 rounded-xl bg-[#FBFBFA] border border-[#E2E8F0]">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#475569] mb-1.5 font-semibold">
                The Operational Challenge
              </h4>
              <p className="text-sm text-[#475569] leading-relaxed">
                {project.fullCaseStudy.challenge}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#FBFBFA] border border-[#E2E8F0] border-l-[3px] border-l-[#0F766E]">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F766E] mb-1.5 font-semibold">
                Engineered Solution
              </h4>
              <p className="text-sm text-[#1A1A1A] leading-relaxed">
                {project.fullCaseStudy.solution}
              </p>
            </div>
          </div>
        )}

        {/* Hardware & Components Deployed */}
        {project.fullCaseStudy?.hardwareDeployed && (
          <div className="py-5 border-b border-[#E2E8F0]">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#475569] mb-2.5 flex items-center gap-1.5 font-semibold">
              <Cpu className="w-3.5 h-3.5 text-[#0F766E]" />
              <span>Hardware &amp; Auto-ID Deployed</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.fullCaseStudy.hardwareDeployed.map((hw, idx) => (
                <span
                  key={idx}
                  className="font-mono text-xs px-2.5 py-1 rounded-lg bg-[#F4F4F0] border border-[#E2E8F0] text-[#0F172A]"
                >
                  {hw}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Measured Outcomes */}
        <div className="py-5">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#475569] mb-3 font-semibold">
            Key Outcomes &amp; Deliverables
          </h4>
          <ul className="space-y-2.5">
            {project.outcomes.map((outcome, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-[#1A1A1A] leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] uppercase px-2.5 py-1 rounded-md bg-[#F4F4F0] text-slate-600"
              >
                {tag}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-xs font-mono uppercase tracking-wider text-white transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
