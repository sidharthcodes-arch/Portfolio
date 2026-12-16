export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface TechStackIconItem {
  id: 'react' | 'nodejs' | 'laravel' | 'mongodb' | 'tailwind' | 'mysql' | 'php' | 'git';
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools';
  detail: string;
}

export interface TechCategoryGroup {
  category: string;
  description: string;
  items: { name: string; role: string }[];
}

export type ProjectCategory = 'All' | 'Full-Stack' | 'Laravel' | 'MERN';

export type ProjectImageTone = 'light-ui' | 'centered-light-ui' | 'dark-ui';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured?: boolean;
  image: string;
  imageBgClass: string;
  imageTone: ProjectImageTone;
  year: string;
  role: string;
  summary: string;
  challenge: string;
  solution: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export const PROFILE = {
  brandName: 'Sidharth Pradhan',
  role: 'Full-Stack Developer',
  avatar: '/images/sidharth-profile.jpg',
  headline: 'Building Scalable Web Solutions',
  subheading:
    'I specialise in MERN Stack and Laravel, creating modern web applications, business management systems and custom software that solve real problems.',
  aboutShort:
    "I'm Sidharth Pradhan, a full-stack developer focused on building efficient, user-friendly and scalable applications. I enjoy solving complex problems, learning new technologies and turning ideas into real products.",
  aboutExtended:
    'From multi-tenant SaaS dashboards and high-throughput REST APIs to tailored point-of-sale and inventory platforms, I bridge clean product engineering with reliable backend architecture. Every application is crafted mobile-first, performance-audited, and built to scale with real business operations.',
  location: 'Siliguri, India',
  email: 'pradhansidharth73@gmail.com',
  githubUrl: 'https://github.com/sidharthcodes-arch',
  linkedinUrl: 'https://www.linkedin.com/in/sidharth-pradhan-33979627a/',
  availability: 'Available for freelance & full-time roles',
};

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'tech-stack', label: 'Tech Stack', href: '#tech-stack' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HERO_SPECIALIZATIONS = [
  'MERN Stack',
  'Laravel',
  'Web Development',
  'APIs & Integrations',
];

export const CORE_TECH_STACK: TechStackIconItem[] = [
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    detail: 'Component architectures, SPAs & interactive state management',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    detail: 'Event-driven REST services, queues & real-time sockets',
  },
  {
    id: 'laravel',
    name: 'Laravel',
    category: 'Backend',
    detail: 'Modular monoliths, RBAC, queues & enterprise business apps',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    detail: 'Flexible document schemas, aggregation pipelines & indexing',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Frontend',
    detail: 'Mobile-first design systems & responsive UI engineering',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    detail: 'Normalized relational modeling, transactions & query tuning',
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'Backend',
    detail: 'Modern typed PHP 8+ backends & legacy modernization',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Tools',
    detail: 'Clean branching workflows, code reviews & CI/CD releases',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'mern',
    number: '01',
    title: 'MERN Stack',
    summary:
      'End-to-end JavaScript applications built with MongoDB, Express, React, and Node.js for fast, interactive user experiences.',
    deliverables: [
      'Responsive React & TypeScript frontends',
      'Scalable Node.js & Express API servers',
      'Real-time updates & role-based dashboards',
    ],
  },
  {
    id: 'laravel',
    number: '02',
    title: 'Laravel',
    summary:
      'Robust business management systems, multi-branch POS platforms, and secure enterprise backends powered by Laravel & MySQL.',
    deliverables: [
      'Clean MVC & service-layer architecture',
      'Automated invoicing, queues & reporting',
      'Granular authentication & permissions',
    ],
  },
  {
    id: 'web-dev',
    number: '03',
    title: 'Web Development',
    summary:
      'Mobile-first marketing sites, SaaS products, and custom internal portals engineered for accessibility, SEO, and speed.',
    deliverables: [
      'Mobile-first responsive UI systems',
      'Core Web Vitals & bundle optimization',
      'Cross-browser & touch-friendly polish',
    ],
  },
  {
    id: 'apis',
    number: '04',
    title: 'APIs & Integrations',
    summary:
      'Reliable RESTful APIs, webhook pipelines, and third-party payment, shipping, or ERP integrations that keep systems in sync.',
    deliverables: [
      'Payment gateways (Razorpay, Stripe)',
      'Structured API docs & schema validation',
      'Secure webhooks & background job sync',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ordra',
    title: 'Ordra',
    subtitle: 'Restaurant POS & Management System',
    category: 'Laravel',
    featured: true,
    image: '/images/project-ordra.jpg',
    imageBgClass: 'bg-[#16151a]',
    imageTone: 'light-ui',
    year: '2026',
    role: 'Lead Full-Stack Developer',
    summary:
      'A complete restaurant point-of-sale, kitchen display, table management, and inventory tracking platform designed for multi-outlet hospitality teams.',
    challenge:
      'Independent restaurants struggled with fragmented billing tools, slow tablet interfaces during peak dinner hours, and inaccurate ingredient stock reconciliation.',
    solution:
      'Engineered a mobile-first POS and kitchen queue workflow backed by Laravel and MySQL transactional order processing, real-time table state updates, and automated GST billing.',
    highlights: [
      'Sub-second order ticket dispatch from floor tablets to kitchen display',
      'Automated inventory deduction per menu recipe with low-stock alerts',
      'Daily shift reconciliation, split-bill checkout, and printable thermal receipts',
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'Alpine.js'],
    liveUrl: '#contact',
    repoUrl: 'https://github.com/sidharthcodes-arch',
  },
  {
    id: 'bigri-batta',
    title: 'Bigri Batta',
    subtitle: 'Lead Discovery & Outreach CRM',
    category: 'MERN',
    featured: true,
    image: '/images/project-bigri-batta.jpg',
    imageBgClass: 'bg-[#0e0b1a]',
    imageTone: 'dark-ui',
    year: '2025',
    role: 'Full-Stack Developer',
    summary:
      'A full-stack lead discovery, social enrichment, and WhatsApp outreach CRM designed to help local agencies manage campaigns, pipelines, and follow-ups from one dashboard.',
    challenge:
      'Sales and outreach teams wasted hours manually checking local business websites, Instagram/Facebook handles, and tracking follow-up statuses across spreadsheets.',
    solution:
      'Built a dark-mode outreach workspace integrating search-API social handle discovery, multi-criteria CRM filtering, campaign tracking, and one-click WhatsApp outreach.',
    highlights: [
      'Automated Instagram and Facebook profile enrichment across local business leads',
      'Multi-filter CRM table with status tracking, inline notes, and campaign grouping',
      'One-click WhatsApp outreach templates and conversion analytics tracking',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    liveUrl: '#contact',
    repoUrl: 'https://github.com/sidharthcodes-arch',
  },
  {
    id: 'roomfind',
    title: 'RoomFind',
    subtitle: 'Room & Rental Discovery Platform',
    category: 'Full-Stack',
    featured: false,
    image: '/images/project-roomfind.jpg',
    imageBgClass: 'bg-[#131518]',
    imageTone: 'centered-light-ui',
    year: '2025',
    role: 'Full-Stack Architect',
    summary:
      'A room and rental property discovery platform connecting tenants and property owners with location-based filtering, verified listings, and direct inquiry workflows.',
    challenge:
      'Students and working professionals faced outdated listings, opaque pricing, and slow mobile search experiences when hunting for nearby rooms.',
    solution:
      'Built a fast, mobile-first discovery portal with multi-criteria search (budget, locality, amenities), saved shortlists, and an owner listing management console.',
    highlights: [
      'Mobile-first search and filter drawer for locality, rent range, and room type',
      'Owner dashboard for managing room availability, photos, and tenant inquiries',
      'Optimized image delivery and clean relational queries for instant results',
    ],
    stack: ['Laravel', 'React', 'MySQL', 'REST API', 'Tailwind CSS'],
    liveUrl: '#contact',
    repoUrl: 'https://github.com/sidharthcodes-arch',
  },
];

export const TECH_CATEGORIES: TechCategoryGroup[] = [
  {
    category: 'Frontend Engineering',
    description: 'Accessible, mobile-first interfaces built with clean component architecture.',
    items: [
      { name: 'React & TypeScript', role: 'Component UI & state' },
      { name: 'Tailwind CSS', role: 'Mobile-first design systems' },
      { name: 'Vite & Modern JS', role: 'Fast builds & modular ES' },
      { name: 'Responsive UX', role: 'Touch & keyboard accessibility' },
    ],
  },
  {
    category: 'Backend Systems',
    description: 'Predictable business logic, API security, and background processing.',
    items: [
      { name: 'Node.js & Express', role: 'Event-driven REST APIs' },
      { name: 'Laravel & PHP 8+', role: 'Enterprise & POS backends' },
      { name: 'Auth & RBAC', role: 'JWT, sessions & permissions' },
      { name: 'Queues & Webhooks', role: 'Async jobs & integrations' },
    ],
  },
  {
    category: 'Databases & Modeling',
    description: 'Schema design tuned for transactional integrity and fast analytics.',
    items: [
      { name: 'MySQL', role: 'Relational ACID workflows' },
      { name: 'MongoDB', role: 'Document & aggregation pipelines' },
      { name: 'Eloquent & Mongoose', role: 'Clean data access layers' },
      { name: 'Query Optimization', role: 'Indexing & pagination' },
    ],
  },
  {
    category: 'Workflow & Delivery',
    description: 'Version control, testing, and repeatable production deployments.',
    items: [
      { name: 'Git & GitHub', role: 'Branching & PR reviews' },
      { name: 'Vitest & Testing', role: 'Component & API verification' },
      { name: 'Linux & Nginx', role: 'Production VPS deployment' },
      { name: 'CI/CD & Cloud', role: 'Automated build pipelines' },
    ],
  },
];
