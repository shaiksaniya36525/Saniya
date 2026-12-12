export type ThemeMode = 'light' | 'dark';

export interface SocialLink {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  href: string;
  handle: string;
}

export interface AcademicHighlight {
  id: string;
  numericValue?: number;
  suffix?: string;
  displayValue: string;
  badge?: string;
  label: string;
  detail: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  viewport: 'desktop' | 'mobile';
}

export interface ProjectItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  targetAudiences?: string[];
  technologies: string[];
  features: string[];
  liveUrl?: string;
  repoUrl?: string;
  liveStatusNote?: string;
  screenshots: ProjectScreenshot[];
  editorialCover: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    pillars: string[];
  };
  caseStudy: {
    overview: string;
    problemStatement: string;
    proposedSolution: string;
    designApproach: string;
    architectureNotes: string[];
  };
}

export type SkillCategoryId =
  | 'all'
  | 'languages'
  | 'web'
  | 'database'
  | 'tools'
  | 'ai'
  | 'soft';

export interface SkillItem {
  id: string;
  name: string;
  qualifier?: string;
  category: Exclude<SkillCategoryId, 'all'>;
  iconKey: string;
  projectSlugs: string[];
}

export interface SkillCategoryMeta {
  id: SkillCategoryId;
  label: string;
  description: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  specialization: string;
  institution: string;
  location: string;
  cgpa: string;
  achievementTitle: string;
  achievementDetail: string;
  focusAreas: string[];
}

export interface CertificationItem {
  id: string;
  number: string;
  title: string;
  issuer: string;
  dateOrDuration: string;
  durationNote?: string;
  score?: string;
  recognition?: string;
  summary: string;
  topics: string[];
  certificateImage?: string;
  verificationUrl?: string;
}

export interface HackathonItem {
  id: string;
  number: string;
  title: string;
  categoryOrTheme: string;
  organizer: string;
  date: string;
  participationType: string;
  summary: string;
}

export interface PortfolioConfig {
  brand: {
    monogram: string;
    name: string;
    shortName: string;
    title: string;
    greeting: string;
    heroSummary: string;
    location: string;
    email: string;
    footerTagline: string;
    resumeUrl: string;
    resumeFilename: string;
    avatarImage?: string;
    socials: SocialLink[];
  };
  seo: {
    title: string;
    description: string;
    siteUrl: string;
    ogImage: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
    highlights: AcademicHighlight[];
    interests: string[];
  };
  projects: ProjectItem[];
  skillCategories: SkillCategoryMeta[];
  skills: SkillItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  hackathons: HackathonItem[];
  contact: {
    heading: string;
    description: string;
    languages: string[];
  };
}
