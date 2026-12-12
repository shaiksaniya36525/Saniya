export type CertificateCategory =
  | 'Programming & Development'
  | 'AI & Data'
  | 'Hackathons'
  | 'Academic Merit'
  | 'Emerging Technologies';

export type CertificateFilterCategory = 'All' | CertificateCategory;

export type RecognitionTone =
  | 'silver'
  | 'plum'
  | 'gold'
  | 'soft-gold'
  | 'lavender'
  | 'neutral';

export interface Certificate {
  id: string;
  title: string;
  subtitle?: string;
  issuer: string;
  organization?: string;
  category: CertificateCategory;
  credentialType: string;
  description: string;
  image: string;
  thumbnail: string;
  aspectWidth: number;
  aspectHeight: number;
  date: string;
  duration?: string;
  score?: string;
  recognition?: string;
  recognitionTone: RecognitionTone;
  verificationUrl?: string;
  allowDownload?: boolean;
  featured: boolean;
  priority: number;
  isPublished: boolean;
}

const RAW_CERTIFICATES: Certificate[] = [
  {
    id: 'nptel-python',
    title: 'The Joy of Computing using Python',
    issuer: 'NPTEL · IIT Madras',
    category: 'Programming & Development',
    credentialType: 'NPTEL Online Certification',
    description:
      "Earned Elite Silver recognition with a 76% score in NPTEL's 12-week Python course from IIT Madras.",
    image: '/certificates/full/python-nptel.webp',
    thumbnail: '/certificates/thumbnails/python-nptel.webp',
    aspectWidth: 1024,
    aspectHeight: 733,
    date: 'January – April 2026',
    duration: '12 Weeks',
    score: '76%',
    recognition: 'Elite Silver',
    recognitionTone: 'silver',
    featured: true,
    priority: 1,
    isPublished: true,
  },
  {
    id: 'nptel-java',
    title: 'Programming in Java',
    issuer: 'NPTEL · IIT Kharagpur',
    category: 'Programming & Development',
    credentialType: 'NPTEL Online Certification',
    description:
      'Completed a 12-week Java programming course with Elite recognition from NPTEL.',
    image: '/certificates/full/java-nptel.webp',
    thumbnail: '/certificates/thumbnails/java-nptel.webp',
    aspectWidth: 1024,
    aspectHeight: 733,
    date: 'July – October 2025',
    duration: '12 Weeks',
    score: '60%',
    recognition: 'Elite',
    recognitionTone: 'plum',
    featured: false,
    priority: 2,
    isPublished: true,
  },
  {
    id: 'llm-young-developers',
    title: 'LLM for Young Developers',
    subtitle: 'Foundational Course',
    issuer: 'FutureSkills Prime / nasscom IT-ITeS SSC',
    organization: 'Program partners: AICTE, INDIAai & Meta',
    category: 'AI & Data',
    credentialType: 'Course Participation',
    description:
      'Completed a foundational course introducing large language models for young developers.',
    image: '/certificates/full/llm-young-developers.webp',
    thumbnail: '/certificates/thumbnails/llm-young-developers.webp',
    aspectWidth: 1024,
    aspectHeight: 723,
    date: '11 December 2026',
    recognition: 'Course Participation',
    recognitionTone: 'lavender',
    featured: false,
    priority: 3,
    isPublished: true,
  },
  {
    id: 'full-stack-development',
    title: 'Foundational Course on Full Stack Development',
    issuer: 'Full Stack Experts Academy',
    organization: 'Innomatics Research Labs',
    category: 'Programming & Development',
    credentialType: 'Certificate of Excellence',
    description:
      'Participated in a five-day foundational course covering full-stack development.',
    image: '/certificates/full/full-stack-development.webp',
    thumbnail: '/certificates/thumbnails/full-stack-development.webp',
    aspectWidth: 1024,
    aspectHeight: 723,
    date: '10–14 August 2026',
    duration: '5 Days',
    recognition: 'Certificate of Excellence',
    recognitionTone: 'soft-gold',
    featured: false,
    priority: 4,
    isPublished: true,
  },
  {
    id: 'academic-first-place',
    title: 'Academic Excellence – First Place',
    issuer: 'SRK Institute of Technology',
    category: 'Academic Merit',
    credentialType: 'Certificate of Merit',
    description:
      'Secured first place in the B.Tech first-year, first-semester examinations.',
    image: '/certificates/full/academic-first-place.webp',
    thumbnail: '/certificates/thumbnails/academic-first-place.webp',
    aspectWidth: 1024,
    aspectHeight: 806,
    date: 'Academic Year 2024–2025',
    recognition: 'First Place · Merit',
    recognitionTone: 'gold',
    featured: false,
    priority: 5,
    isPublished: true,
  },
  {
    id: 'devjam',
    title: 'DEVJAM 1.0',
    subtitle: 'Web Application Development + AI',
    issuer: 'SRK Institute of Technology',
    organization: 'Brainovision Solutions India Pvt. Ltd.',
    category: 'Hackathons',
    credentialType: 'Certificate of Participation',
    description:
      'Participated in a hackathon focused on web application development and AI.',
    image: '/certificates/full/devjam.webp',
    thumbnail: '/certificates/thumbnails/devjam.webp',
    aspectWidth: 1024,
    aspectHeight: 723,
    date: '27 February 2026',
    recognition: 'Participation',
    recognitionTone: 'neutral',
    featured: false,
    priority: 6,
    isPublished: true,
  },
  {
    id: 'ai-tools-claude',
    title: 'AI Tools & Claude Workshop',
    issuer: 'be10x',
    category: 'AI & Data',
    credentialType: 'Certificate of Completion',
    description:
      'Explored AI-assisted coding, debugging, presentations and data analysis.',
    image: '/certificates/full/ai-tools-claude.webp',
    thumbnail: '/certificates/thumbnails/ai-tools-claude.webp',
    aspectWidth: 1024,
    aspectHeight: 682,
    date: '30 August 2026',
    recognition: 'Completion',
    recognitionTone: 'lavender',
    featured: false,
    priority: 7,
    isPublished: true,
  },
  {
    id: 'quantum-computing',
    title: 'Foundations of Quantum Computing',
    issuer: 'Siddhartha Academy of Higher Education',
    category: 'Emerging Technologies',
    credentialType: 'Certificate of Participation',
    description:
      'Participated in a two-day training program on quantum computing fundamentals.',
    image: '/certificates/full/quantum-computing.webp',
    thumbnail: '/certificates/thumbnails/quantum-computing.webp',
    aspectWidth: 1024,
    aspectHeight: 576,
    date: '30–31 January 2026',
    duration: '2 Days',
    recognition: 'Participation',
    recognitionTone: 'neutral',
    featured: false,
    priority: 8,
    isPublished: true,
  },
  {
    id: 'msme-ideathon',
    title: 'MSME IDEA Hackathon 6.0 – Screening Ideathon',
    issuer: 'Vijaya Institute of Pharmaceutical Sciences for Women',
    category: 'Hackathons',
    credentialType: 'Certificate of Participation',
    description:
      'Presented an innovative idea during the screening ideathon for MSME IDEA Hackathon 6.0.',
    image: '/certificates/full/msme-ideathon.webp',
    thumbnail: '/certificates/thumbnails/msme-ideathon.webp',
    aspectWidth: 1024,
    aspectHeight: 703,
    date: '20 July 2026',
    recognition: 'Participation',
    recognitionTone: 'neutral',
    featured: false,
    priority: 9,
    isPublished: true,
  },
  {
    id: 'excel-advanced',
    title: 'Excel Basic & Advanced',
    issuer: 'DV Analytics',
    category: 'AI & Data',
    credentialType: 'Certificate of Participation',
    description:
      'Practised Excel formulas, PivotTables, lookup functions and dashboard creation.',
    image: '/certificates/full/excel-advanced.webp',
    thumbnail: '/certificates/thumbnails/excel-advanced.webp',
    aspectWidth: 1024,
    aspectHeight: 722,
    date: '7 October 2026',
    recognition: 'Participation',
    recognitionTone: 'lavender',
    featured: false,
    priority: 10,
    isPublished: true,
  },
];

const CATEGORY_ORDER: CertificateCategory[] = [
  'Programming & Development',
  'AI & Data',
  'Hackathons',
  'Academic Merit',
  'Emerging Technologies',
];

/**
 * Returns published certificates deduplicated by ID and sorted by ascending priority.
 */
export function getPublishedCertificates(): Certificate[] {
  const seen = new Set<string>();
  const unique: Certificate[] = [];

  for (const cert of RAW_CERTIFICATES) {
    if (!cert.isPublished || !cert.image || !cert.thumbnail) continue;
    if (seen.has(cert.id)) continue;
    seen.add(cert.id);
    unique.push(cert);
  }

  return unique.sort((a, b) => a.priority - b.priority);
}

/**
 * Guarantees exactly one featured certificate is returned, falling back to priority #1 if none is flagged.
 */
export function getFeaturedCertificate(
  list = getPublishedCertificates(),
): Certificate | null {
  if (list.length === 0) return null;
  return list.find((c) => c.featured) ?? list[0] ?? null;
}

export interface CategoryFilterMeta {
  id: CertificateFilterCategory;
  label: string;
  count: number;
}

/**
 * Builds category filter chips dynamically from published certificates.
 */
export function getCertificateCategories(
  list = getPublishedCertificates(),
): CategoryFilterMeta[] {
  const counts = new Map<CertificateCategory, number>();
  for (const cert of list) {
    counts.set(cert.category, (counts.get(cert.category) ?? 0) + 1);
  }

  const filters: CategoryFilterMeta[] = [
    { id: 'All', label: 'All Certificates', count: list.length },
  ];

  for (const cat of CATEGORY_ORDER) {
    const count = counts.get(cat) ?? 0;
    if (count > 0) {
      filters.push({ id: cat, label: cat, count });
    }
  }

  return filters;
}

export function filterCertificatesByCategory(
  list: Certificate[],
  category: CertificateFilterCategory,
): Certificate[] {
  if (category === 'All') return list;
  return list.filter((c) => c.category === category);
}
