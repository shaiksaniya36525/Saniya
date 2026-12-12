import type { PortfolioConfig } from '@/types/portfolio';

const SITE_URL =
  import.meta.env.VITE_SITE_URL?.replace(/\/+$/, '') ||
  'https://shaiksaniya.vercel.app';

export const portfolioData: PortfolioConfig = {
  brand: {
    monogram: 'SS',
    name: 'Shaik Saniya',
    shortName: 'Saniya',
    title: 'Aspiring Software Developer',
    greeting: "Hello, I'm",
    heroSummary:
      "I'm a Computer Science Engineering student who enjoys turning ideas into practical, user-focused web applications.",
    location: 'Vijayawada, Andhra Pradesh, India',
    email: 'shaiksaniya36525@gmail.com',
    footerTagline: 'Designed with care. Built with curiosity.',
    resumeUrl: '/resume/Shaik_Saniya_Resume.pdf',
    resumeFilename: 'Shaik_Saniya_Resume.pdf',
    socials: [
      {
        id: 'github',
        label: 'GitHub',
        href: 'https://github.com/shaiksaniya36525',
        handle: 'github.com/shaiksaniya36525',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        href: 'https://linkedin.com/in/saniyashaik2006',
        handle: 'linkedin.com/in/saniyashaik2006',
      },
      {
        id: 'email',
        label: 'Email',
        href: 'mailto:shaiksaniya36525@gmail.com',
        handle: 'shaiksaniya36525@gmail.com',
      },
    ],
  },
  seo: {
    title: 'Shaik Saniya | Aspiring Software Developer & CSE Student',
    description:
      "Explore Shaik Saniya's software development portfolio, featuring web applications, programming skills, academic achievements and certifications.",
    siteUrl: SITE_URL,
    ogImage: `${SITE_URL}/og-image.png`,
  },
  about: {
    heading: 'A Little About Me',
    paragraphs: [
      "I'm Shaik Saniya, a Computer Science and Engineering student at SRK Institute of Technology, Vijayawada, with a CGPA of 9.0/10.",
      'I enjoy building websites that solve practical problems and make information easier to access. My experience includes developing web applications using HTML, CSS, JavaScript, PHP and MySQL, alongside programming practice in C, Python and Java.',
      "I'm currently exploring full-stack development and AI-assisted development while strengthening my problem-solving and programming skills.",
    ],
    highlights: [
      {
        id: 'cgpa',
        numericValue: 9.0,
        suffix: '/10',
        displayValue: '9.0/10',
        label: 'Current CGPA',
        detail: 'B.Tech in Computer Science and Engineering at SRK Institute of Technology',
      },
      {
        id: 'rank',
        numericValue: 1,
        suffix: 'st Place',
        displayValue: '1st Place',
        badge: 'Academic Excellence',
        label: 'B.Tech First-Semester Examination',
        detail: 'Academic Year 2024–25',
      },
      {
        id: 'nptel',
        numericValue: 76,
        suffix: '%',
        displayValue: '76% Elite',
        badge: 'Elite',
        label: 'NPTEL Python Certification',
        detail: 'The Joy of Computing Using Python · IIT Madras',
      },
    ],
    interests: [
      'Web Development',
      'Creative Designing',
      'AI Tools',
      'Teaching and Mentoring',
      'Drawing and DIY Crafts',
    ],
  },
  projects: [
    {
      id: 'gov-schemes',
      slug: 'government-schemes-awareness',
      number: '01',
      title: 'Government Schemes Awareness',
      category: 'Full-Stack Web Application',
      summary:
        'A web application designed to simplify access to government welfare schemes and help users discover relevant opportunities based on their eligibility.',
      targetAudiences: [
        'Women',
        'Children',
        'Senior Citizens',
        'Farmers',
        'Students',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'XAMPP'],
      features: [
        'Scheme search',
        'Category-based filtering',
        'Eligibility checking',
        'MySQL database integration',
        'Online deployment',
      ],
      liveUrl: 'https://revgovscheme.freehosting.dev/',
      screenshots: [
        {
          src: '/projects/gov-schemes-desktop.webp',
          alt: 'Desktop screenshot of the Government Scheme Portal showing navigation bar, headline, scheme stats, and Get Started action',
          caption: 'Landing portal interface at revgovscheme.freehosting.dev',
          viewport: 'desktop',
        },
        {
          src: '/projects/gov-schemes-categories.webp',
          alt: 'Category selection view in Government Schemes Awareness featuring Women, Students, Senior Citizens, and Farmers',
          caption: 'Beneficiary category filtering across welfare groups (categories.php)',
          viewport: 'desktop',
        },
      ],
      editorialCover: {
        eyebrow: 'Full-Stack Civic Utility · PHP & MySQL',
        headline: 'Making Public Welfare Discoverable',
        subtitle:
          'Structured scheme search, beneficiary category filtering, and guided eligibility checks backed by a relational MySQL schema.',
        pillars: ['Women', 'Children', 'Senior Citizens', 'Farmers', 'Students'],
      },
      caseStudy: {
        overview:
          'Government Schemes Awareness brings scattered welfare information into one clear, searchable web application so citizens can quickly locate programs suited to their needs.',
        problemStatement:
          'Official welfare notifications and scheme rules are often spread across multiple portals and documents, making it difficult for students, farmers, women, children, and senior citizens to identify which schemes apply to them.',
        proposedSolution:
          'Built a structured full-stack PHP and MySQL application where schemes are organized by beneficiary category and paired with search, category-based filtering, and eligibility checking.',
        designApproach:
          'Prioritized readability, straightforward category navigation, and low-friction filtering so first-time visitors can find relevant scheme details without hunting through dense paperwork.',
        architectureNotes: [
          'Frontend pages crafted with semantic HTML, CSS, and interactive JavaScript filtering.',
          'Server-side queries and form handling implemented in PHP connected to a MySQL database.',
          'Developed and tested locally using XAMPP before deploying online.',
        ],
      },
    },
    {
      id: 'amazon-ecommerce',
      slug: 'amazon-inspired-ecommerce',
      number: '02',
      title: 'Amazon-Inspired E-Commerce Website',
      category: 'Frontend Development',
      summary:
        'A responsive e-commerce interface developed to explore product presentation, category navigation and modern webpage layouts.',
      technologies: ['HTML', 'CSS'],
      features: [
        'Product listings',
        'Category navigation',
        'Shopping website layout',
        'Responsive design concepts',
        'Structured frontend presentation',
      ],
      liveUrl: 'https://amazon-clone-henna-five.vercel.app/',
      screenshots: [
        {
          src: '/projects/amazon-clone-desktop.webp',
          alt: 'Desktop screenshot of the Amazon-Inspired E-Commerce Website showing navigation header, hero banner, and product category cards',
          caption: 'Hero storefront and navigation bar at amazon-clone-henna-five.vercel.app',
          viewport: 'desktop',
        },
        {
          src: '/projects/amazon-clone-products.webp',
          alt: 'Multi-column product category grid cards including Fashion, Kitchen essentials, Toys, and Mobile accessories',
          caption: 'Structured product showcase rows and multi-card category grids',
          viewport: 'desktop',
        },
      ],
      editorialCover: {
        eyebrow: 'Frontend Layout Study · HTML & CSS',
        headline: 'Structured E-Commerce Presentation',
        subtitle:
          'Multi-band storefront layout exploring header navigation, category grids, and responsive product showcase blocks.',
        pillars: [
          'Product Listings',
          'Category Navigation',
          'Responsive Layout',
          'Visual Hierarchy',
        ],
      },
      caseStudy: {
        overview:
          'A frontend layout project focused on translating complex retail navigation, hero promotions, and multi-column product cards into clean, structured HTML and CSS.',
        problemStatement:
          'Large e-commerce storefronts pack search bars, department navigation, promotional banners, and dozens of product categories onto one page without overwhelming shoppers.',
        proposedSolution:
          'Designed and coded an Amazon-inspired storefront interface using semantic HTML and modular CSS layout rules to practice clear visual hierarchy and category discovery.',
        designApproach:
          'Focused on disciplined alignment, predictable card spacing, clear visual separation between header navigation and product grids, and adaptable layout structure.',
        architectureNotes: [
          'Built purely with HTML5 and CSS3 to strengthen core box-model, Flexbox, and grid layout fundamentals.',
          'Organized storefront sections into top utility navigation, category sub-bar, hero banner, and multi-card product rows.',
          'Deployed on Vercel for instant browser previewing and testing.',
        ],
      },
    },
  ],
  skillCategories: [
    {
      id: 'all',
      label: 'All Capabilities',
      description: 'Complete technical and collaborative toolkit across languages, web, databases, and workflow tools.',
    },
    {
      id: 'languages',
      label: 'Programming',
      description: 'Core imperative and object-oriented programming foundations.',
    },
    {
      id: 'web',
      label: 'Web Development',
      description: 'Frontend structure, styling, interactivity, and server-rendered web foundations.',
    },
    {
      id: 'database',
      label: 'Database',
      description: 'Relational data modeling and structured querying.',
    },
    {
      id: 'tools',
      label: 'Dev Tools',
      description: 'Version control, local server stacks, and editor environments.',
    },
    {
      id: 'ai',
      label: 'AI-Assisted',
      description: 'Modern productivity workflows using AI tools responsibly.',
    },
    {
      id: 'soft',
      label: 'Soft Skills',
      description: 'Leadership, communication, and collaborative habits.',
    },
  ],
  skills: [
    {
      id: 'c',
      name: 'C',
      category: 'languages',
      iconKey: 'code',
      projectSlugs: [],
    },
    {
      id: 'python',
      name: 'Python',
      category: 'languages',
      iconKey: 'terminal',
      projectSlugs: [],
    },
    {
      id: 'java',
      name: 'Java',
      category: 'languages',
      iconKey: 'coffee',
      projectSlugs: [],
    },
    {
      id: 'html5',
      name: 'HTML5',
      category: 'web',
      iconKey: 'layout',
      projectSlugs: ['government-schemes-awareness', 'amazon-inspired-ecommerce'],
    },
    {
      id: 'css3',
      name: 'CSS3',
      category: 'web',
      iconKey: 'palette',
      projectSlugs: ['government-schemes-awareness', 'amazon-inspired-ecommerce'],
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      qualifier: 'Basic',
      category: 'web',
      iconKey: 'braces',
      projectSlugs: ['government-schemes-awareness'],
    },
    {
      id: 'php',
      name: 'PHP',
      qualifier: 'Project Experience',
      category: 'web',
      iconKey: 'server',
      projectSlugs: ['government-schemes-awareness'],
    },
    {
      id: 'fullstack',
      name: 'Full-Stack Development',
      qualifier: 'Foundational',
      category: 'web',
      iconKey: 'layers',
      projectSlugs: ['government-schemes-awareness'],
    },
    {
      id: 'mysql',
      name: 'MySQL',
      category: 'database',
      iconKey: 'database',
      projectSlugs: ['government-schemes-awareness'],
    },
    {
      id: 'sql',
      name: 'SQL',
      category: 'database',
      iconKey: 'table',
      projectSlugs: ['government-schemes-awareness'],
    },
    {
      id: 'git',
      name: 'Git',
      category: 'tools',
      iconKey: 'git-branch',
      projectSlugs: [],
    },
    {
      id: 'github',
      name: 'GitHub',
      category: 'tools',
      iconKey: 'github',
      projectSlugs: [],
    },
    {
      id: 'vscode',
      name: 'Visual Studio Code',
      category: 'tools',
      iconKey: 'code-2',
      projectSlugs: [],
    },
    {
      id: 'xampp',
      name: 'XAMPP',
      category: 'tools',
      iconKey: 'hard-drive',
      projectSlugs: ['government-schemes-awareness'],
    },
    {
      id: 'ai-coding',
      name: 'AI-Assisted Coding',
      category: 'ai',
      iconKey: 'sparkles',
      projectSlugs: [],
    },
    {
      id: 'ai-debugging',
      name: 'Debugging Assistance',
      category: 'ai',
      iconKey: 'bug',
      projectSlugs: [],
    },
    {
      id: 'ai-presentations',
      name: 'Presentation Tools',
      category: 'ai',
      iconKey: 'presentation',
      projectSlugs: [],
    },
    {
      id: 'ai-data',
      name: 'Data Analysis Tools',
      category: 'ai',
      iconKey: 'bar-chart',
      projectSlugs: [],
    },
    {
      id: 'leadership',
      name: 'Leadership',
      category: 'soft',
      iconKey: 'compass',
      projectSlugs: [],
    },
    {
      id: 'communication',
      name: 'Communication',
      category: 'soft',
      iconKey: 'message-square',
      projectSlugs: [],
    },
    {
      id: 'problem-solving',
      name: 'Problem Solving',
      category: 'soft',
      iconKey: 'lightbulb',
      projectSlugs: ['government-schemes-awareness', 'amazon-inspired-ecommerce'],
    },
    {
      id: 'teamwork',
      name: 'Teamwork',
      category: 'soft',
      iconKey: 'users',
      projectSlugs: [],
    },
    {
      id: 'time-management',
      name: 'Time Management',
      category: 'soft',
      iconKey: 'clock',
      projectSlugs: [],
    },
    {
      id: 'adaptability',
      name: 'Adaptability',
      category: 'soft',
      iconKey: 'refresh-cw',
      projectSlugs: [],
    },
    {
      id: 'quick-learning',
      name: 'Quick Learning',
      category: 'soft',
      iconKey: 'zap',
      projectSlugs: [],
    },
  ],
  education: [
    {
      id: 'btech-cse',
      degree: 'Bachelor of Technology',
      specialization: 'Computer Science and Engineering',
      institution: 'SRK Institute of Technology',
      location: 'Vijayawada, Andhra Pradesh',
      cgpa: '9.0/10',
      achievementTitle: 'First Place · Academic Year 2024–25',
      achievementDetail:
        'Secured First Place in the B.Tech First-Semester Examination during the academic year 2024–25.',
      focusAreas: [
        'Programming in C, Python & Java',
        'Web Technologies & Databases',
        'Problem Solving & Software Foundations',
      ],
    },
  ],
  certifications: [
    {
      id: 'nptel-python',
      number: '01',
      title: 'The Joy of Computing Using Python',
      issuer: 'NPTEL – IIT Madras',
      dateOrDuration: 'January – April 2026',
      score: '76%',
      recognition: 'Elite Silver',
      summary:
        'Completed the NPTEL certification offered by IIT Madras with a 76% score and Elite Silver recognition, focusing on computational thinking and problem solving with Python.',
      topics: ['Python Fundamentals', 'Computational Thinking', 'Problem Solving'],
    },
    {
      id: 'nptel-java',
      number: '02',
      title: 'Programming in Java',
      issuer: 'NPTEL – IIT Kharagpur',
      dateOrDuration: 'July – October 2025',
      score: '60%',
      recognition: 'Elite',
      summary:
        'Completed the NPTEL course offered by IIT Kharagpur with Elite recognition, covering object-oriented programming principles and core Java syntax.',
      topics: ['Object-Oriented Programming', 'Core Java', 'Control Flow & Classes'],
    },
    {
      id: 'fullstack-innomatics',
      number: '03',
      title: '5-Day Foundational Course on Full Stack Development',
      issuer: 'Full Stack Experts Academy / Innomatics Research Labs',
      dateOrDuration: 'August 2026',
      durationNote: '5-Day Foundational Course',
      summary:
        'Intensive foundational training introducing how modern frontend interfaces connect with backend application workflows.',
      topics: ['Frontend Foundations', 'Backend Concepts', 'Full-Stack Workflow'],
    },
    {
      id: 'be10x-ai',
      number: '04',
      title: 'AI Tools & Claude Workshop',
      issuer: 'be10x',
      dateOrDuration: 'August 2026',
      summary:
        'Hands-on workshop focused on integrating AI tools and Claude into coding, debugging, presentations, and structured productivity workflows.',
      topics: ['AI-Assisted Workflows', 'Claude Usage', 'Productivity & Analysis'],
    },
    {
      id: 'quantum-siddhartha',
      number: '05',
      title: 'Foundations of Quantum Computing',
      issuer: 'Siddhartha Academy of Higher Education',
      dateOrDuration: '30–31 January 2026',
      durationNote: 'Two Days',
      summary:
        'Two-day foundational program introducing core concepts and mathematical intuition behind quantum computing.',
      topics: ['Quantum Computing Basics', 'Qubits & Logic Intuition'],
    },
  ],
  hackathons: [
    {
      id: 'devjam-1',
      number: '01',
      title: 'DEVJAM 1.0',
      categoryOrTheme: 'Web Application Development + AI',
      organizer: 'SRK Institute of Technology and Brainovision Solutions',
      date: '27 February 2026',
      participationType: 'Participant',
      summary:
        'Participated in a collaborative web application development and AI sprint building practical solutions under event timelines.',
    },
    {
      id: 'msme-ideathon',
      number: '02',
      title: 'MSME IDEA HACKATHON 6.0',
      categoryOrTheme: 'Ideathon',
      organizer: 'VIPW, Vijayawada',
      date: '20 July 2026',
      participationType: 'Participant',
      summary:
        'Participated in an ideathon focused on structured problem framing and proposing practical technology-enabled concepts.',
    },
  ],
  contact: {
    heading: "Let's Build Something Together",
    description:
      "Have an opportunity, a project idea or an interesting problem to solve? I'd love to hear from you.",
    languages: ['English', 'Hindi', 'Telugu', 'Urdu'],
  },
};
