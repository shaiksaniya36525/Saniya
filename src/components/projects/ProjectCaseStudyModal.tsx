import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Share2,
  X,
} from 'lucide-react';
import type { ProjectItem } from '@/types/portfolio';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onShareProject: (project: ProjectItem) => void;
}

export function ProjectCaseStudyModal({
  project,
  onClose,
  onShareProject,
}: ProjectCaseStudyModalProps) {
  const [shotIndex, setShotIndex] = useState(0);

  useEffect(() => {
    setShotIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (
        project.screenshots.length > 1 &&
        (e.key === 'ArrowRight' || e.key === 'ArrowLeft')
      ) {
        setShotIndex((prev) =>
          e.key === 'ArrowRight'
            ? (prev + 1) % project.screenshots.length
            : (prev - 1 + project.screenshots.length) %
              project.screenshots.length,
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          data-modal-overlay
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-[75] flex items-center justify-center p-2 sm:p-5"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#17121F]/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-borderSubtle bg-bgSurface shadow-elevated"
          >
            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-borderSubtle px-5 py-4 sm:px-8">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-royalPlum">
                  Case Study {project.number} · {project.category}
                </div>
                <h2
                  id="case-study-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-textPrimary"
                >
                  {project.title}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onShareProject(project)}
                  aria-label="Share project link"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-borderSubtle px-3.5 text-xs font-medium text-textPrimary transition-colors hover:border-champagneGold"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Share</span>
                </button>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-royalPlum px-4 text-xs font-semibold text-white dark:text-[#17121F] transition-opacity hover:opacity-92"
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-borderSubtle text-textSecondary transition-colors hover:text-textPrimary"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8 space-y-8">
              {/* Screenshot Gallery */}
              {project.screenshots.length > 0 && (
                <div className="space-y-3">
                  <div className="relative overflow-hidden rounded-2xl border border-borderSubtle bg-bgSecondary">
                    <img
                      src={project.screenshots[shotIndex]?.src}
                      alt={project.screenshots[shotIndex]?.alt}
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                    {project.screenshots.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setShotIndex(
                              (prev) =>
                                (prev - 1 + project.screenshots.length) %
                                project.screenshots.length,
                            )
                          }
                          aria-label="Previous screenshot"
                          className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-borderSubtle bg-bgSurface/90 text-textPrimary shadow-soft backdrop-blur-sm hover:border-champagneGold"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setShotIndex(
                              (prev) => (prev + 1) % project.screenshots.length,
                            )
                          }
                          aria-label="Next screenshot"
                          className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-borderSubtle bg-bgSurface/90 text-textPrimary shadow-soft backdrop-blur-sm hover:border-champagneGold"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-textSecondary">
                    <span>{project.screenshots[shotIndex]?.caption}</span>
                    {project.screenshots.length > 1 && (
                      <span className="font-mono">
                        {shotIndex + 1} / {project.screenshots.length}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Overview & Details Grid */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <section className="rounded-2xl border border-borderSubtle bg-bgSecondary/40 p-5">
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-royalPlum">
                    Project Overview
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-textSecondary">
                    {project.caseStudy.overview}
                  </p>
                </section>

                <section className="rounded-2xl border border-borderSubtle bg-bgSecondary/40 p-5">
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-royalPlum">
                    Problem Statement
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-textSecondary">
                    {project.caseStudy.problemStatement}
                  </p>
                </section>

                <section className="rounded-2xl border border-borderSubtle bg-bgSecondary/40 p-5">
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-royalPlum">
                    Proposed Solution
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-textSecondary">
                    {project.caseStudy.proposedSolution}
                  </p>
                </section>

                <section className="rounded-2xl border border-borderSubtle bg-bgSecondary/40 p-5">
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-royalPlum">
                    Design Approach
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-textSecondary">
                    {project.caseStudy.designApproach}
                  </p>
                </section>
              </div>

              {/* Architecture & Implemented Features */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-textSecondary mb-3">
                    Implemented Features
                  </h3>
                  <ul className="space-y-2 text-sm text-textPrimary">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagneGold" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-textSecondary mb-3">
                    Technical Implementation
                  </h3>
                  <ul className="space-y-2 text-sm text-textSecondary">
                    {project.caseStudy.architectureNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <Layers className="mt-0.5 h-4 w-4 shrink-0 text-royalPlum" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Stack & Audiences */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-borderSubtle pt-5">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-borderSubtle bg-bgSecondary px-3.5 py-1 font-mono text-xs text-textPrimary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {project.targetAudiences && (
                  <div className="text-xs text-textSecondary">
                    Designed for:{' '}
                    <span className="font-medium text-textPrimary">
                      {project.targetAudiences.join(' · ')}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
