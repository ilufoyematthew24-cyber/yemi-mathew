import { useEffect, useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const [activeProtoIdx, setActiveProtoIdx] = useState(0);

  useEffect(() => {
    setActiveProtoIdx(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const cs = project.caseStudy;
  const activeStep = cs.prototypeSteps[activeProtoIdx] || cs.prototypeSteps[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#040506]/85 p-4 backdrop-blur-md md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="my-auto w-full max-w-[1020px] overflow-hidden rounded-[26px] border border-white/20 bg-[#0B0D10] shadow-2xl">
        {/* Sticky Modal Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0B0D10]/90 px-6 py-4 backdrop-blur-md">
          <div className="min-w-0">
            <p className="font-mono text-xs tracking-wide text-[#B8FF3B]">
              {project.index} · {project.category}
            </p>
            <h3
              id="case-study-modal-title"
              className="truncate font-display text-lg font-bold text-[#F4F5F0]"
            >
              {project.name} — {project.tagline}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Case Study"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-[#F4F5F0] transition-colors hover:border-[#B8FF3B] hover:bg-[#B8FF3B] hover:text-[#060708]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-col gap-10 p-6 md:p-10">
          <div className="h-[260px] overflow-hidden rounded-[18px] border border-white/10 md:h-[310px]">
            <ProjectArtwork theme={project.previewTheme} accent={project.accentColor} />
          </div>

          <div className="grid grid-cols-1 gap-4 rounded-[18px] border border-white/10 bg-[#0D0F12] p-5 md:grid-cols-3">
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[#646963]">
                Role
              </span>
              <strong className="mt-1 block text-sm font-semibold text-[#F4F5F0]">
                {project.role}
              </strong>
            </div>
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[#646963]">
                Tools
              </span>
              <strong className="mt-1 block text-sm font-semibold text-[#F4F5F0]">
                {project.tools}
              </strong>
            </div>
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[#646963]">
                Scope
              </span>
              <strong className="mt-1 block text-sm font-semibold text-[#F4F5F0]">
                End-to-End Product Case Study
              </strong>
            </div>
          </div>

          {/* 01 & 02 */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h4 className="mb-2.5 font-mono text-xs tracking-wider text-[#B8FF3B]">
                01. Project Overview
              </h4>
              <p className="text-[15px] leading-relaxed text-[#9A9F98]">{cs.overview}</p>
            </div>
            <div>
              <h4 className="mb-2.5 font-mono text-xs tracking-wider text-[#B8FF3B]">
                02. Problem Statement
              </h4>
              <p className="text-[15px] leading-relaxed text-[#9A9F98]">{cs.problem}</p>
            </div>
          </div>

          {/* 03 */}
          <div>
            <h4 className="mb-2.5 font-mono text-xs tracking-wider text-[#B8FF3B]">
              03. Research &amp; Discovery
            </h4>
            <p className="text-[15px] leading-relaxed text-[#9A9F98]">{cs.research}</p>
          </div>

          {/* 04 */}
          <div>
            <h4 className="mb-3 font-mono text-xs tracking-wider text-[#B8FF3B]">
              04. User Personas
            </h4>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {cs.personas.map((persona) => (
                <div
                  key={persona.name}
                  className="rounded-[18px] border border-white/10 bg-[#0D0F12] p-5"
                >
                  <strong className="mb-1.5 block text-sm font-semibold text-[#F4F5F0]">
                    {persona.name}
                  </strong>
                  <p className="text-sm leading-relaxed text-[#9A9F98]">{persona.need}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 05 & 07 */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[18px] border border-white/10 bg-[#0D0F12] p-5">
              <h4 className="mb-2.5 font-mono text-xs tracking-wider text-[#B8FF3B]">
                05. Information Architecture
              </h4>
              <p className="font-mono text-xs leading-loose text-[#9A9F98]">
                {cs.ia.join(' ')}
              </p>
            </div>
            <div className="rounded-[18px] border border-white/10 bg-[#0D0F12] p-5">
              <h4 className="mb-2.5 font-mono text-xs tracking-wider text-[#B8FF3B]">
                07. Wireframes &amp; Structure
              </h4>
              <p className="text-sm leading-relaxed text-[#9A9F98]">{cs.wireframeNotes}</p>
            </div>
          </div>

          {/* 06 */}
          <div>
            <h4 className="mb-3 font-mono text-xs tracking-wider text-[#B8FF3B]">
              06. User Flows
            </h4>
            <div className="flex flex-wrap items-center gap-2.5">
              {cs.userFlow.map((step, idx) => (
                <div key={step} className="flex items-center gap-2.5">
                  <span className="rounded-[10px] border border-white/10 bg-[#0D0F12] px-3.5 py-2 text-xs font-medium text-[#F4F5F0]">
                    {step}
                  </span>
                  {idx < cs.userFlow.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 text-[#B8FF3B]" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 08 & 09 */}
          <div>
            <h4 className="mb-3 font-mono text-xs tracking-wider text-[#B8FF3B]">
              08 &amp; 09. High-Fidelity UI &amp; Interactive Prototype States
            </h4>
            <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Prototype Stages">
              {cs.prototypeSteps.map((step, idx) => (
                <button
                  key={step.label}
                  type="button"
                  role="tab"
                  aria-selected={activeProtoIdx === idx}
                  onClick={() => setActiveProtoIdx(idx)}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 font-mono text-xs transition-colors ${
                    activeProtoIdx === idx
                      ? 'bg-[#B8FF3B] font-semibold text-[#060708]'
                      : 'border border-white/10 bg-[#0D0F12] text-[#9A9F98] hover:text-[#F4F5F0]'
                  }`}
                >
                  {step.label}
                </button>
              ))}
            </div>
            <div className="rounded-[18px] border border-white/10 bg-[#07090B] p-6">
              <strong className="mb-1.5 block font-display text-sm font-semibold text-[#B8FF3B]">
                {activeStep.label}
              </strong>
              <p className="text-[15px] leading-relaxed text-[#9A9F98]">{activeStep.detail}</p>
            </div>
          </div>

          {/* 10 */}
          <div className="rounded-[18px] border border-[#B8FF3B]/35 bg-[#B8FF3B]/10 p-6">
            <h4 className="mb-2 font-mono text-xs tracking-wider text-[#B8FF3B]">
              10. Final Solution &amp; Outcomes
            </h4>
            <p className="text-[15px] leading-relaxed text-[#F4F5F0]">{cs.outcomes}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
