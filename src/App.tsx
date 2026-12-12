import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { useTheme } from '@/hooks/useTheme';
import type { ProjectItem, SkillItem } from '@/types/portfolio';
import { copyText, shareOrCopy } from '@/utils/share';

import { Preloader } from '@/components/common/Preloader';
import { Navbar } from '@/components/navigation/Navbar';
import { BackToTop } from '@/components/common/BackToTop';
import { Toast } from '@/components/common/Toast';
import { PrintResumeSheet } from '@/components/common/PrintResumeSheet';
import { HeroSection } from '@/sections/Hero/HeroSection';
import { AboutSection } from '@/sections/About/AboutSection';

const ProjectsSection = lazy(() =>
  import('@/sections/Projects/ProjectsSection').then((m) => ({
    default: m.ProjectsSection,
  })),
);
const SkillsSection = lazy(() =>
  import('@/sections/Skills/SkillsSection').then((m) => ({
    default: m.SkillsSection,
  })),
);
const EducationSection = lazy(() =>
  import('@/sections/Education/EducationSection').then((m) => ({
    default: m.EducationSection,
  })),
);
const CertificationsSection = lazy(() =>
  import('@/sections/Certifications/CertificationsSection').then((m) => ({
    default: m.CertificationsSection,
  })),
);
const ContactSection = lazy(() =>
  import('@/sections/Contact/ContactSection').then((m) => ({
    default: m.ContactSection,
  })),
);
const FooterSection = lazy(() =>
  import('@/sections/Footer/FooterSection').then((m) => ({
    default: m.FooterSection,
  })),
);

const ProjectCaseStudyModal = lazy(() =>
  import('@/components/projects/ProjectCaseStudyModal').then((m) => ({
    default: m.ProjectCaseStudyModal,
  })),
);
const ResumeViewerModal = lazy(() =>
  import('@/components/resume/ResumeViewerModal').then((m) => ({
    default: m.ResumeViewerModal,
  })),
);
const CommandPalette = lazy(() =>
  import('@/components/common/CommandPalette').then((m) => ({
    default: m.CommandPalette,
  })),
);

function getProjectFromLocation(): ProjectItem | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (!match) return null;
  const slug = decodeURIComponent(match[1]);
  return portfolioData.projects.find((p) => p.slug === slug) ?? null;
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(
    getProjectFromLocation,
  );
  const [resumeOpen, setResumeOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToastMsg(message);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = window.setTimeout(() => setToastMsg(null), 2600);
    return () => window.clearTimeout(t);
  }, [toastMsg]);

  // Browser back/forward button support for case study URLs
  useEffect(() => {
    const onPopState = () => {
      setActiveProject(getProjectFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Global Cmd/Ctrl + K command palette shortcut
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openCaseStudy = useCallback((project: ProjectItem) => {
    setActiveProject(project);
    const targetPath = `/projects/${project.slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ projectSlug: project.slug }, '', targetPath);
    }
  }, []);

  const closeCaseStudy = useCallback(() => {
    setActiveProject(null);
    if (window.location.pathname.startsWith('/projects/')) {
      window.history.pushState({}, '', '/');
    }
  }, []);

  const handleSelectSkill = useCallback((skill: SkillItem) => {
    setSelectedSkillId((prev) => (prev === skill.id ? null : skill.id));
  }, []);

  const highlightedProjectSlugs = useMemo(() => {
    if (!selectedSkillId) return [];
    const found = portfolioData.skills.find((s) => s.id === selectedSkillId);
    return found?.projectSlugs ?? [];
  }, [selectedSkillId]);

  const jumpToProject = useCallback((slug: string) => {
    const el = document.getElementById(`project-${slug}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const ok = await copyText(portfolioData.brand.email);
    notify(
      ok
        ? 'Email copied to clipboard.'
        : `Email: ${portfolioData.brand.email}`,
    );
  }, [notify]);

  const handleSharePortfolio = useCallback(async () => {
    const url = window.location.origin;
    const result = await shareOrCopy({
      title: portfolioData.seo.title,
      text: portfolioData.seo.description,
      url,
    });
    if (result === 'copied') notify('Portfolio link copied to clipboard.');
    else if (result === 'shared') notify('Portfolio shared.');
  }, [notify]);

  const handleShareProject = useCallback(
    async (project: ProjectItem) => {
      const shareUrl = `${window.location.origin}/projects/${project.slug}`;
      const result = await shareOrCopy({
        title: `${project.title} — ${portfolioData.brand.name}`,
        text: project.summary,
        url: shareUrl,
      });
      if (result === 'copied') notify('Case study link copied to clipboard.');
      else if (result === 'shared') notify('Case study shared.');
    },
    [notify],
  );

  const pageTitle = activeProject
    ? `${activeProject.title} | ${portfolioData.brand.name}`
    : portfolioData.seo.title;

  const pageDescription = activeProject
    ? activeProject.summary
    : portfolioData.seo.description;

  const canonicalUrl = activeProject
    ? `${portfolioData.seo.siteUrl}/projects/${activeProject.slug}`
    : `${portfolioData.seo.siteUrl}/`;

  const personJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: portfolioData.brand.name,
      jobTitle: portfolioData.brand.title,
      description: portfolioData.seo.description,
      url: portfolioData.seo.siteUrl,
      email: `mailto:${portfolioData.brand.email}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Vijayawada',
        addressRegion: 'Andhra Pradesh',
        addressCountry: 'IN',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'SRK Institute of Technology',
      },
      sameAs: portfolioData.brand.socials
        .filter((s) => s.id !== 'email')
        .map((s) => s.href),
      knowsLanguage: portfolioData.contact.languages,
    }),
    [],
  );

  return (
    <MotionConfig reducedMotion="user">
      <Helmet>
        <html lang="en" data-theme={theme} />
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={canonicalUrl} />

        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={portfolioData.seo.ogImage} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={portfolioData.seo.ogImage} />

        <script type="application/ld+json">
          {JSON.stringify(personJsonLd)}
        </script>
      </Helmet>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-royalPlum focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Preloader />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />

      <main id="main-content" tabIndex={-1}>
        <HeroSection
          theme={theme}
          onOpenResume={() => setResumeOpen(true)}
        />
        <AboutSection />

        <Suspense fallback={<div className="min-h-[400px]" />}>
          <ProjectsSection
            highlightedSlugs={highlightedProjectSlugs}
            onOpenCaseStudy={openCaseStudy}
            onShareProject={handleShareProject}
          />
          <SkillsSection
            selectedSkillId={selectedSkillId}
            onSelectSkill={handleSelectSkill}
            onJumpToProject={jumpToProject}
            onOpenCaseStudy={openCaseStudy}
          />
          <EducationSection />
          <CertificationsSection />
          <ContactSection onNotify={notify} />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <FooterSection />
      </Suspense>

      <PrintResumeSheet />

      <BackToTop />

      <Suspense fallback={null}>
        {activeProject && (
          <ProjectCaseStudyModal
            project={activeProject}
            onClose={closeCaseStudy}
            onShareProject={handleShareProject}
          />
        )}

        {resumeOpen && (
          <ResumeViewerModal
            open={resumeOpen}
            onClose={() => setResumeOpen(false)}
          />
        )}

        {paletteOpen && (
          <CommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenResume={() => setResumeOpen(true)}
            onOpenProject={openCaseStudy}
            onCopyEmail={handleCopyEmail}
            onSharePortfolio={handleSharePortfolio}
          />
        )}
      </Suspense>

      <Toast message={toastMsg} />
    </MotionConfig>
  );
}

export default App;
