import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Braces,
  Bug,
  Clock,
  Code,
  Code2,
  Coffee,
  Compass,
  Database,
  GitBranch,
  Github,
  HardDrive,
  Layers,
  Layout,
  Lightbulb,
  MessageSquare,
  Palette,
  Presentation,
  RefreshCw,
  Server,
  Sparkles,
  Table2,
  Terminal,
  Users,
  Zap,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { Reveal } from '@/components/animations/Reveal';
import type { ProjectItem, SkillCategoryId, SkillItem } from '@/types/portfolio';
import { cn } from '@/utils/cn';

interface SkillsSectionProps {
  selectedSkillId: string | null;
  onSelectSkill: (skill: SkillItem) => void;
  onJumpToProject: (slug: string) => void;
  onOpenCaseStudy: (project: ProjectItem) => void;
}

function renderSkillIcon(iconKey: string) {
  const props = { className: 'h-4 w-4 shrink-0' };
  switch (iconKey) {
    case 'code':
      return <Code {...props} />;
    case 'terminal':
      return <Terminal {...props} />;
    case 'coffee':
      return <Coffee {...props} />;
    case 'layout':
      return <Layout {...props} />;
    case 'palette':
      return <Palette {...props} />;
    case 'braces':
      return <Braces {...props} />;
    case 'server':
      return <Server {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'database':
      return <Database {...props} />;
    case 'table':
      return <Table2 {...props} />;
    case 'git-branch':
      return <GitBranch {...props} />;
    case 'github':
      return <Github {...props} />;
    case 'code-2':
      return <Code2 {...props} />;
    case 'hard-drive':
      return <HardDrive {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'bug':
      return <Bug {...props} />;
    case 'presentation':
      return <Presentation {...props} />;
    case 'bar-chart':
      return <BarChart3 {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'message-square':
      return <MessageSquare {...props} />;
    case 'lightbulb':
      return <Lightbulb {...props} />;
    case 'users':
      return <Users {...props} />;
    case 'clock':
      return <Clock {...props} />;
    case 'refresh-cw':
      return <RefreshCw {...props} />;
    case 'zap':
      return <Zap {...props} />;
    default:
      return <Code {...props} />;
  }
}

export function SkillsSection({
  selectedSkillId,
  onSelectSkill,
  onJumpToProject,
  onOpenCaseStudy,
}: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('all');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const visibleSkills = useMemo(() => {
    if (activeCategory === 'all') return portfolioData.skills;
    return portfolioData.skills.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const activeCategoryMeta = useMemo(
    () =>
      portfolioData.skillCategories.find((c) => c.id === activeCategory) ??
      portfolioData.skillCategories[0],
    [activeCategory],
  );

  const selectedSkill = useMemo(
    () =>
      portfolioData.skills.find((s) => s.id === selectedSkillId) ??
      portfolioData.skills.find((s) => s.id === 'html5') ??
      null,
    [selectedSkillId],
  );

  const linkedProjects = useMemo(() => {
    if (!selectedSkill) return [];
    return portfolioData.projects.filter((p) =>
      selectedSkill.projectSlugs.includes(p.slug),
    );
  }, [selectedSkill]);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    const total = portfolioData.skillCategories.length;
    let nextIdx: number | null = null;
    if (event.key === 'ArrowRight') nextIdx = (idx + 1) % total;
    if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + total) % total;
    if (event.key === 'Home') nextIdx = 0;
    if (event.key === 'End') nextIdx = total - 1;
    if (nextIdx !== null) {
      event.preventDefault();
      setActiveCategory(portfolioData.skillCategories[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-padding bg-bgSecondary/45 border-y border-borderSubtle/70"
    >
      <div className="editorial-container">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-royalPlum">
                  03 · Capabilities
                </span>
                <span className="h-[1px] w-10 bg-champagneGold/70" />
              </div>
              <h2
                id="skills-heading"
                className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.4rem)] font-semibold leading-[1.08] text-textPrimary"
              >
                My Technical Toolkit
              </h2>
              <p className="mt-3 text-base text-textSecondary">
                Select any skill to inspect its role and jump directly to featured projects demonstrating it in practice.
              </p>
            </div>
            <div className="font-mono text-xs text-textSecondary">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-champagneGold" />
                <span>Gold dot indicates featured project evidence</span>
              </span>
            </div>
          </div>
        </Reveal>

        {/* Keyboard-accessible Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          {portfolioData.skillCategories.map((cat, idx) => {
            const selected = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveCategory(cat.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={cn(
                  'min-h-[44px] rounded-full border px-4 py-2 text-xs sm:text-sm font-medium transition-all',
                  selected
                    ? 'border-royalPlum bg-royalPlum text-white dark:text-[#17121F] shadow-soft'
                    : 'border-borderSubtle bg-bgSurface text-textSecondary hover:border-champagneGold hover:text-textPrimary',
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <p className="mt-4 text-sm text-textSecondary">
          {activeCategoryMeta.description}
        </p>

        {/* Skills Grid */}
        <div
          role="tabpanel"
          className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          {visibleSkills.map((skill) => {
            const isSelected = selectedSkill?.id === skill.id;
            const hasProject = skill.projectSlugs.length > 0;
            return (
              <button
                key={skill.id}
                type="button"
                onClick={() => onSelectSkill(skill)}
                aria-pressed={isSelected}
                className={cn(
                  'group flex min-h-[64px] items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-200',
                  isSelected
                    ? 'border-royalPlum bg-softLavender/65 shadow-editorial -translate-y-0.5'
                    : 'border-borderSubtle bg-bgSurface shadow-[var(--shadow-soft),var(--surface-bevel)] hover:-translate-y-1 hover:border-champagneGold hover:shadow-elevated active:translate-y-0',
                )}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={cn(
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors',
                      isSelected
                        ? 'bg-royalPlum text-white dark:text-[#17121F]'
                        : 'bg-bgSecondary text-royalPlum group-hover:bg-softLavender',
                    )}
                  >
                    {renderSkillIcon(skill.iconKey)}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-textPrimary">
                      {skill.name}
                    </div>
                    {skill.qualifier && (
                      <div className="truncate font-mono text-[11px] text-textSecondary">
                        {skill.qualifier}
                      </div>
                    )}
                  </div>
                </div>
                {hasProject && (
                  <span
                    title="Demonstrated in featured projects"
                    className="h-2 w-2 shrink-0 rounded-full bg-champagneGold"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Smart Skill-to-Project Connection Spotlight */}
        {selectedSkill && (
          <div className="mt-8 rounded-3xl border border-borderSubtle bg-bgSurface p-5 sm:p-6 shadow-soft">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-royalPlum">
                  Skill Spotlight · {selectedSkill.name}
                  {selectedSkill.qualifier ? ` (${selectedSkill.qualifier})` : ''}
                </div>
                {linkedProjects.length > 0 ? (
                  <p className="mt-1 text-sm text-textSecondary">
                    Applied across{' '}
                    <span className="font-medium text-textPrimary">
                      {linkedProjects.length}{' '}
                      {linkedProjects.length === 1
                        ? 'featured project'
                        : 'featured projects'}
                    </span>
                    :
                  </p>
                ) : (
                  <p className="mt-1 text-sm text-textSecondary">
                    Practiced through academic coursework, problem solving, certifications, and workshop training.
                  </p>
                )}
              </div>

              {linkedProjects.length > 0 && (
                <div className="flex flex-wrap gap-2.5">
                  {linkedProjects.map((project) => (
                    <div
                      key={project.id}
                      className="flex items-center gap-2 rounded-full border border-borderSubtle bg-bgSecondary/70 pl-4 pr-1.5 py-1.5"
                    >
                      <button
                        type="button"
                        onClick={() => onJumpToProject(project.slug)}
                        className="text-xs sm:text-sm font-medium text-textPrimary hover:text-royalPlum"
                      >
                        {project.title}
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy(project)}
                        aria-label={`Open case study for ${project.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-royalPlum text-white dark:text-[#17121F] transition-opacity hover:opacity-90"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
