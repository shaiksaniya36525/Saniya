import { useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ExternalLink,
  Share2,
} from 'lucide-react';
import type { ProjectItem } from '@/types/portfolio';
import { cn } from '@/utils/cn';
import { Reveal } from '@/components/animations/Reveal';
import { TiltCard3D } from '@/components/common/TiltCard3D';

interface ProjectShowcaseProps {
  project: ProjectItem;
  reversed?: boolean;
  highlighted?: boolean;
  onOpenCaseStudy: (project: ProjectItem) => void;
  onShareProject: (project: ProjectItem) => void;
}

export function ProjectShowcase({
  project,
  reversed = false,
  highlighted = false,
  onOpenCaseStudy,
  onShareProject,
}: ProjectShowcaseProps) {
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  const hasScreenshots = project.screenshots.length > 0 && !imgFailed;
  const currentShot = project.screenshots[activeShotIndex];
  const displayDomain = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : '';

  return (
    <Reveal>
      <article
        id={`project-${project.slug}`}
        className={cn(
          'editorial-card rounded-[2rem] p-5 sm:p-8 lg:p-10 transition-all',
          highlighted &&
            'ring-2 ring-champagneGold/70 ring-offset-2 ring-offset-bgPrimary',
        )}
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Browser Mockup */}
          <div
            className={cn(
              'lg:col-span-7',
              reversed ? 'lg:order-2' : 'lg:order-1',
            )}
          >
            <TiltCard3D maxTilt={2.8} className="rounded-2xl">
              <div className="group overflow-hidden rounded-2xl border border-borderSubtle bg-bgSecondary/80 shadow-elevated">
              {/* Browser Chrome */}
              <div className="flex items-center justify-between gap-3 border-b border-borderSubtle bg-bgSurface/90 px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-dustyRose/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-champagneGold/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-royalPlum/45" />
                </div>
                {displayDomain && (
                  <div className="truncate rounded-full border border-borderSubtle bg-bgSecondary/70 px-3 py-1 font-mono text-[11px] text-textSecondary">
                    {displayDomain}
                  </div>
                )}
                <div className="flex items-center gap-1.5">
                  {project.screenshots.length > 1 &&
                    project.screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => {
                          setImgFailed(false);
                          setActiveShotIndex(idx);
                        }}
                        aria-label={`Preview screen ${idx + 1} for ${project.title}`}
                        className={cn(
                          'h-2.5 rounded-full transition-all',
                          idx === activeShotIndex
                            ? 'w-5 bg-royalPlum'
                            : 'w-2.5 bg-borderSubtle hover:bg-champagneGold',
                        )}
                      />
                    ))}
                </div>
              </div>

              {/* Screenshot OR Editorial Typography Cover */}
              <button
                type="button"
                onClick={() => onOpenCaseStudy(project)}
                aria-label={`Open full case study for ${project.title}`}
                className="relative block aspect-[16/10] w-full overflow-hidden text-left focus-visible:outline-none"
              >
                {hasScreenshots && currentShot ? (
                  <>
                    <img
                      src={currentShot.src}
                      alt={currentShot.alt}
                      width={960}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-luxury group-hover:scale-[1.025]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#17121F]/75 via-[#17121F]/25 to-transparent px-4 py-3 text-xs text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="font-mono text-[11px] truncate pr-2">
                        {currentShot.caption}
                      </span>
                      <span className="inline-flex items-center gap-1 shrink-0 font-medium">
                        <span>Inspect Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </>
                ) : (
                  <div
                    className="flex h-full w-full flex-col justify-between p-6 sm:p-8 transition-transform duration-500 ease-luxury group-hover:scale-[1.015]"
                    style={{
                      background:
                        'radial-gradient(circle at 80% 18%, var(--hero-glow-lavender), transparent 60%), radial-gradient(circle at 18% 82%, var(--hero-glow-rose), transparent 55%), var(--bg-surface)',
                    }}
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-royalPlum">
                      {project.editorialCover.eyebrow}
                    </span>
                    <div>
                      <h4 className="font-display text-2xl sm:text-3xl font-semibold text-textPrimary">
                        {project.editorialCover.headline}
                      </h4>
                      <p className="mt-2 max-w-md text-sm text-textSecondary">
                        {project.editorialCover.subtitle}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.editorialCover.pillars.map((pillar) => (
                        <span
                          key={pillar}
                          className="rounded-full border border-borderSubtle bg-bgSurface/80 px-3 py-1 font-mono text-[11px] text-textPrimary"
                        >
                          {pillar}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </button>
              </div>
            </TiltCard3D>
          </div>

          {/* Editorial Content Column */}
          <div
            className={cn(
              'lg:col-span-5 space-y-5',
              reversed ? 'lg:order-1' : 'lg:order-2',
            )}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-royalPlum">
                Project {project.number} · {project.category}
              </span>
              {highlighted && (
                <span className="rounded-full bg-[var(--badge-gold-bg)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--badge-gold-text)]">
                  Skill Match
                </span>
              )}
            </div>

            <h3 className="font-display text-3xl sm:text-4xl font-semibold leading-[1.1] text-textPrimary">
              {project.title}
            </h3>

            <p className="text-sm sm:text-base leading-relaxed text-textSecondary">
              {project.summary}
            </p>

            {/* Target Audiences (when present) */}
            {project.targetAudiences && project.targetAudiences.length > 0 && (
              <div>
                <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-textSecondary">
                  Target Audiences
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.targetAudiences.map((aud) => (
                    <span
                      key={aud}
                      className="rounded-full bg-[var(--badge-rose-bg)] px-3 py-1 text-xs font-medium text-[var(--badge-rose-text)]"
                    >
                      {aud}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Key Features */}
            <div>
              <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-textSecondary">
                Key Features
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-textPrimary">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 text-champagneGold" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technology Stack */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-borderSubtle bg-bgSecondary/80 px-3 py-1 font-mono text-xs text-textPrimary"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onOpenCaseStudy(project)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-royalPlum px-5 py-2.5 text-xs sm:text-sm font-semibold text-white dark:text-[#17121F] transition-opacity hover:opacity-92"
              >
                <BookOpen className="h-4 w-4" />
                <span>Case Study</span>
              </button>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-borderSubtle bg-bgSurface px-5 py-2.5 text-xs sm:text-sm font-semibold text-textPrimary transition-colors hover:border-champagneGold hover:text-royalPlum"
                >
                  <span>Live Website</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}

              <button
                type="button"
                onClick={() => onShareProject(project)}
                aria-label={`Share ${project.title} case study link`}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-borderSubtle bg-bgSurface text-textSecondary transition-colors hover:border-champagneGold hover:text-royalPlum"
              >
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
