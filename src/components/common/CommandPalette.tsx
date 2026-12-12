import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Compass,
  Copy,
  FileText,
  FolderOpen,
  Github,
  Linkedin,
  Mail,
  Moon,
  Search,
  Share2,
  Sun,
  X,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import type { ProjectItem, ThemeMode } from '@/types/portfolio';
import { cn } from '@/utils/cn';

interface CommandAction {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onOpenProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
  onSharePortfolio: () => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onOpenResume,
  onOpenProject,
  onCopyEmail,
  onSharePortfolio,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions: CommandAction[] = useMemo(() => {
    const scrollTo = (id: string) => {
      onClose();
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    };

    return [
      {
        id: 'nav-home',
        group: 'Navigate',
        label: 'Go to Hero / Top',
        hint: '#home',
        keywords: 'home hero top start',
        icon: <Compass className="h-4 w-4" />,
        run: () => scrollTo('home'),
      },
      {
        id: 'nav-about',
        group: 'Navigate',
        label: 'Go to About Me',
        hint: '#about',
        keywords: 'about bio cgpa srk',
        icon: <Compass className="h-4 w-4" />,
        run: () => scrollTo('about'),
      },
      {
        id: 'nav-projects',
        group: 'Navigate',
        label: 'Go to Selected Work',
        hint: '#projects',
        keywords: 'projects work portfolio',
        icon: <Compass className="h-4 w-4" />,
        run: () => scrollTo('projects'),
      },
      {
        id: 'nav-skills',
        group: 'Navigate',
        label: 'Go to Technical Toolkit',
        hint: '#skills',
        keywords: 'skills tech stack languages',
        icon: <Compass className="h-4 w-4" />,
        run: () => scrollTo('skills'),
      },
      {
        id: 'nav-education',
        group: 'Navigate',
        label: 'Go to Education & Certifications',
        hint: '#education',
        keywords: 'education nptel certifications hackathons',
        icon: <Compass className="h-4 w-4" />,
        run: () => scrollTo('education'),
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Go to Contact',
        hint: '#contact',
        keywords: 'contact email message form',
        icon: <Mail className="h-4 w-4" />,
        run: () => scrollTo('contact'),
      },
      ...portfolioData.projects.map((project) => ({
        id: `project-${project.id}`,
        group: 'Case Studies',
        label: `Case Study: ${project.title}`,
        hint: project.category,
        keywords: `${project.title} ${project.technologies.join(' ')} ${project.category}`,
        icon: <FolderOpen className="h-4 w-4" />,
        run: () => {
          onClose();
          onOpenProject(project);
        },
      })),
      {
        id: 'action-resume',
        group: 'Actions',
        label: 'View Privacy-Safe Resume',
        hint: 'PDF Preview',
        keywords: 'resume cv pdf download view',
        icon: <FileText className="h-4 w-4" />,
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: 'Copy Email Address',
        hint: portfolioData.brand.email,
        keywords: 'copy email shaiksaniya mail',
        icon: <Copy className="h-4 w-4" />,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'action-theme',
        group: 'Preferences',
        label:
          theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode',
        hint: theme === 'light' ? 'Dark' : 'Light',
        keywords: 'theme dark light mode appearance',
        icon:
          theme === 'light' ? (
            <Moon className="h-4 w-4" />
          ) : (
            <Sun className="h-4 w-4" />
          ),
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'action-share',
        group: 'Actions',
        label: 'Share Portfolio Link',
        hint: 'Share / Copy URL',
        keywords: 'share copy link portfolio',
        icon: <Share2 className="h-4 w-4" />,
        run: () => {
          onSharePortfolio();
          onClose();
        },
      },
      {
        id: 'social-linkedin',
        group: 'Profiles',
        label: 'Open LinkedIn Profile',
        hint: 'External',
        keywords: 'linkedin social profile',
        icon: <Linkedin className="h-4 w-4" />,
        run: () => {
          window.open(
            portfolioData.brand.socials.find((s) => s.id === 'linkedin')?.href,
            '_blank',
            'noopener,noreferrer',
          );
          onClose();
        },
      },
      {
        id: 'social-github',
        group: 'Profiles',
        label: 'Open GitHub Profile',
        hint: 'External',
        keywords: 'github code repositories profile',
        icon: <Github className="h-4 w-4" />,
        run: () => {
          window.open(
            portfolioData.brand.socials.find((s) => s.id === 'github')?.href,
            '_blank',
            'noopener,noreferrer',
          );
          onClose();
        },
      },
    ];
  }, [
    onClose,
    onCopyEmail,
    onOpenProject,
    onOpenResume,
    onSharePortfolio,
    onToggleTheme,
    theme,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q),
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0,
        );
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length
            ? (prev - 1 + filtered.length) % filtered.length
            : 0,
        );
      } else if (event.key === 'Enter' && filtered[selectedIndex]) {
        event.preventDefault();
        filtered[selectedIndex].run();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [filtered, onClose, open, selectedIndex]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="command-palette-dialog"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          data-command-palette
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-16 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#17121F]/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-borderSubtle bg-bgSurface shadow-elevated"
          >
            <div className="flex items-center gap-3 border-b border-borderSubtle px-4 py-3.5">
              <Search className="h-4 w-4 text-textSecondary shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, open a case study, view resume..."
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-textPrimary placeholder:text-textSecondary focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="flex h-9 w-9 items-center justify-center rounded-full text-textSecondary hover:bg-bgSecondary hover:text-textPrimary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-textSecondary">
                  No matching commands found.
                </p>
              ) : (
                <ul role="listbox" aria-label="Available actions" className="space-y-1">
                  {filtered.map((action, index) => {
                    const active = index === selectedIndex;
                    return (
                      <li key={action.id} role="option" aria-selected={active}>
                        <button
                          type="button"
                          onMouseEnter={() => setSelectedIndex(index)}
                          onClick={action.run}
                          className={cn(
                            'flex min-h-[44px] w-full items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left transition-colors',
                            active
                              ? 'bg-softLavender text-textPrimary'
                              : 'text-textPrimary hover:bg-bgSecondary/70',
                          )}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-bgSecondary text-royalPlum">
                              {action.icon}
                            </span>
                            <div className="min-w-0">
                              <div className="truncate text-sm font-medium">
                                {action.label}
                              </div>
                              <div className="text-[11px] font-mono text-textSecondary">
                                {action.group}
                              </div>
                            </div>
                          </div>
                          {action.hint && (
                            <span className="hidden sm:inline-flex items-center gap-1 shrink-0 font-mono text-[11px] text-textSecondary">
                              <span>{action.hint}</span>
                              {action.hint === 'External' && (
                                <ArrowUpRight className="h-3 w-3" />
                              )}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-borderSubtle bg-bgSecondary/50 px-4 py-2.5 text-[11px] font-mono text-textSecondary">
              <span>↑↓ Navigate · Enter Select</span>
              <span>Esc Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
