import { portfolioData } from '@/data/portfolio';
import { Reveal } from '@/components/animations/Reveal';
import { ProjectShowcase } from '@/components/projects/ProjectShowcase';
import type { ProjectItem } from '@/types/portfolio';

interface ProjectsSectionProps {
  highlightedSlugs: string[];
  onOpenCaseStudy: (project: ProjectItem) => void;
  onShareProject: (project: ProjectItem) => void;
}

export function ProjectsSection({
  highlightedSlugs,
  onOpenCaseStudy,
  onShareProject,
}: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-padding"
    >
      <div className="editorial-container">
        <Reveal>
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-royalPlum">
                02 · Featured Projects
              </span>
              <span className="h-[1px] w-10 bg-champagneGold/70" />
            </div>
            <h2
              id="projects-heading"
              className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.4rem)] font-semibold leading-[1.08] text-textPrimary"
            >
              Selected Work
            </h2>
            <p className="mt-3 text-base text-textSecondary">
              Practical web applications built to improve access to information and explore structured, responsive interface design.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 space-y-10 sm:space-y-12">
          {portfolioData.projects.map((project, index) => (
            <ProjectShowcase
              key={project.id}
              project={project}
              reversed={index % 2 === 1}
              highlighted={highlightedSlugs.includes(project.slug)}
              onOpenCaseStudy={onOpenCaseStudy}
              onShareProject={onShareProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
