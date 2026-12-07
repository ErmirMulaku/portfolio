export type Platform = 'web' | 'ios' | 'android' | 'desktop';

export type ProjectLinkKind =
  | 'live'
  | 'appstore'
  | 'playstore'
  | 'github'
  | 'dashboard'
  | 'menu'
  | 'storybook'
  | 'npm'
  | 'desktop';

export type ProjectLink = {
  label: string;
  href: string;
  kind: ProjectLinkKind;
};

export type ProjectMedia = {
  type: 'browser' | 'tablet' | 'phone' | 'image';
  /**
   * Screenshot path under /public (e.g. /screenshots/eduwo.png). Projects without
   * media render a labeled DeviceFrame placeholder at the correct aspect ratio.
   */
  src: string;
  alt: string;
};

/** Technologies a project is built with, split by side. Shown on the detail page. */
export type BuiltWith = {
  frontend: string[];
  backend: string[];
  ai?: string[];
};

/** An AI feature of a project, shown in the detail page's "AI solutions" section. */
export type AiSolution = {
  name: string;
  description: string; // one short line
};

export type Project = {
  slug: string;
  name: string;
  tagline: string; // one line, what it is
  role: string; // e.g. "Frontend → Full-stack"
  timeframe?: string; // e.g. "2021 – present"
  summary: string; // 2–4 sentences, the story
  highlights: string[]; // 3–5 bullet outcomes / hard parts
  stack: string[]; // tech tags
  builtWith?: BuiltWith; // main technologies per layer, shown in the detail page header
  aiSolutions?: AiSolution[];
  aiHighlights?: string[]; // 2–3 short lines for the card's AI row; full list is aiSolutions
  platforms: Platform[];
  featured: boolean; // flagship => larger card
  /** Personal learning project, not client or employer work. */
  learning?: boolean;
  links: ProjectLink[];
  media?: ProjectMedia[];
};

/**
 * Single source of truth for portfolio project content.
 * Content verified from the live sites — see SPEC §5. Do not embellish.
 */
export const projects: Project[] = [
  {
    slug: 'eduwo',
    name: 'Eduwo',
    tagline: 'Swiss continuing-education platform with AI-based course matching.',
    role: 'Frontend Developer → Software Engineer',
    timeframe: '2021 – 2026',
    summary:
      'Eduwo helps people in Switzerland discover and compare further-education programmes. AI-based matching recommends courses in ~3 minutes; users compare offers side by side. Multilingual (German, French, Italian, English) with 300+ partner schools. My primary long-term product — grew from frontend into full-stack ownership.',
    highlights: [
      '300+ partner schools',
      '4-language i18n',
      'Comparison engine',
      'High-traffic production platform',
      'SEO-critical (Next.js / SSR)',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Laravel',
      'Python',
      'Docker',
      'PHP',
      'MariaDB',
      'Coolify',
      'GitHub Actions',
      'Playwright',
    ],
    builtWith: { frontend: ['Next.js'], backend: ['Laravel'], ai: ['Python', 'OpenAI'] },
    aiHighlights: [
      'RAG course-advisor chat',
      'AI course matching from each user’s goals',
      'AI that discovers courses on provider websites and creates or updates them',
    ],
    aiSolutions: [
      {
        name: 'AI course matching',
        description:
          'Semantic search with OpenAI embeddings and FAISS recommends matching courses.',
      },
      {
        name: 'Chat assistant',
        description: 'A GPT-powered assistant that answers learners’ questions about courses.',
      },
      {
        name: 'Create with AI',
        description: 'Fills in a new course automatically from the school’s course page.',
      },
      {
        name: 'Course discovery',
        description: 'Finds new and cancelled courses on partner school websites.',
      },
      {
        name: 'AI development workflow',
        description:
          'Co-built with the lead engineer: Claude Code agents implement issues as pull requests, locally, via @claude in GitHub and overnight. About 220 AI-written PRs reviewed and merged.',
      },
      {
        name: 'AI writing help',
        description: 'Drafts course content and emails inside the CRM.',
      },
    ],
    platforms: ['web'],
    featured: true,
    links: [{ label: 'Visit eduwo.ch', href: 'https://eduwo.ch/en', kind: 'live' }],
    media: [
      {
        type: 'browser',
        src: '/screenshots/eduwo.png',
        alt: 'Screenshot of the Eduwo continuing-education platform homepage.',
      },
      {
        type: 'tablet',
        src: '/screenshots/eduwo-tablet.png',
        alt: 'The Eduwo continuing-education platform on a tablet.',
      },
      {
        type: 'phone',
        src: '/screenshots/eduwo-mobile.png',
        alt: 'The Eduwo continuing-education platform on a phone.',
      },
    ],
  },
  {
    slug: 'scan2order',
    name: 'S2O',
    tagline: 'Multi-tenant restaurant SaaS, live, built with Viviark.',
    role: 'Full-stack, multi-platform · Viviark',
    summary:
      'A multi-tenant restaurant SaaS with a web admin, a mobile app and a desktop POS on a shared NestJS API. Orders flow in real time to kitchen and bar, and every restaurant runs in its own isolated environment. The app is live on the App Store and Google Play.',
    highlights: [
      'Web admin, mobile app and desktop POS',
      'Shared NestJS API',
      'Real-time order pipeline to kitchen and bar',
      'Server-enforced status transitions',
      'Per-restaurant isolated tenancy',
      'Live on the App Store and Google Play',
    ],
    stack: ['Next.js', 'NestJS', 'OpenAI vision', 'React Native (Expo)', 'Electron', 'Socket.IO'],
    aiHighlights: [
      'Supplier bills captured from a photo and turned into structured stock data',
      'Matched to existing inventory, with a person approving before anything is saved',
    ],
    aiSolutions: [
      {
        name: 'Menu from a photo',
        description:
          '“Krijo me AI”: GPT-4o vision reads photos of a paper menu and builds the digital menu: categories, products, prices and descriptions.',
      },
      {
        name: 'Invoice scanning',
        description:
          '“Skano Faturën”: GPT-4o-mini reads a supplier invoice photo — items, quantities, units and unit costs.',
      },
      {
        name: 'AI development workflow',
        description:
          'Claude Code turns a Trello card into a plan, code, a pull request and a test checklist, and splits feature ideas into linked cards.',
      },
    ],
    platforms: ['web', 'ios', 'android', 'desktop'],
    featured: true,
    links: [
      {
        // Deep link to a real table so the menu opens with live data instead of an empty state.
        label: 'Web menu',
        href: 'https://s2o-menu-theta.vercel.app/?businessId=ac31efdf-6a08-4f38-a87a-9c6bbbceca4d&tableId=0a741bcb-4126-4d75-9d50-bb841997085b',
        kind: 'menu',
      },
      {
        label: 'Desktop app',
        href: 'https://github.com/ErmirMulaku/portfolio/releases/download/s2o-desktop-v1.0.0/S2O.Desktop-Setup-1.0.0.exe',
        kind: 'desktop',
      },
      {
        label: 'App Store',
        href: 'https://apps.apple.com/us/app/s2o-app/id6747823831',
        kind: 'appstore',
      },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.s2o.app',
        kind: 'playstore',
      },
    ],
    media: [
      {
        type: 'browser',
        src: '/screenshots/s2o-desktop-app.png',
        alt: 'Screenshot of the S2O desktop app.',
      },
      {
        type: 'phone',
        src: '/screenshots/s2o-menu.png',
        alt: 'Screenshot of the S2O NFC web menu.',
      },
      {
        type: 'phone',
        src: '/screenshots/s2o-app.png',
        alt: 'Screenshot of the S2O staff mobile app.',
      },
    ],
  },
  {
    slug: 'spicy-analytics',
    name: 'Spicy Analytics',
    tagline:
      'Website for a data-science and AI software company serving health, government and finance.',
    role: 'Frontend / full-stack (marketing + product site)',
    summary:
      'Corporate site for Spicy Analytics, a software company that builds analytical platforms and AI systems for large institutions. It covers capability pages (knowledge graphs, federated learning, agentic AI), six industry sectors from digital health to telecom, research and EU-project pages, a newsroom, and a client wall (Pfizer, Novartis, Roche, Deutsche Telekom, Vodafone, INTERPOL and more).',
    highlights: [
      'Enterprise B2B site',
      'Capability + industry pages',
      'Research & EU project pages',
      'Newsroom',
      'Client / reference wall',
      'i18n + SEO',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'i18n', 'SSR/SEO'],
    platforms: ['web'],
    featured: false,
    links: [
      {
        label: 'Visit spicyanalytics.com',
        href: 'https://www.spicyanalytics.com/en',
        kind: 'live',
      },
    ],
    media: [
      {
        type: 'browser',
        src: '/screenshots/spicy-analytics.png',
        alt: 'Screenshot of the Spicy Analytics data-science company site.',
      },
      {
        type: 'tablet',
        src: '/screenshots/spicy-analytics-tablet.png',
        alt: 'The Spicy Analytics site on a tablet.',
      },
      {
        type: 'phone',
        src: '/screenshots/spicy-analytics-mobile.png',
        alt: 'The Spicy Analytics site on a phone.',
      },
    ],
  },
  {
    slug: 'three60-music',
    name: 'Three60 Music',
    tagline: 'Artist management & global music distribution, with an integrated shop.',
    role: 'Frontend / full-stack',
    summary:
      'A full-service music company site — artist development, career management, and music distribution (360 Media) — including an e-commerce cart / shop flow.',
    highlights: [
      'Distribution + artist-management product',
      'E-commerce / cart',
      'Media-rich',
      'CDN assets',
    ],
    stack: ['Next.js', 'React', 'E-commerce'],
    platforms: ['web'],
    featured: false,
    links: [
      { label: 'Visit three60-music.com', href: 'https://www.three60-music.com/', kind: 'live' },
    ],
    media: [
      {
        type: 'browser',
        src: '/screenshots/three60-music.png',
        alt: 'Screenshot of the Three60 Music artist-management site.',
      },
      {
        type: 'tablet',
        src: '/screenshots/three60-music-tablet.png',
        alt: 'The Three60 Music site on a tablet.',
      },
      {
        type: 'phone',
        src: '/screenshots/three60-music-mobile.png',
        alt: 'The Three60 Music site on a phone.',
      },
    ],
  },
  {
    slug: 'tutorhub',
    name: 'TutorHub',
    tagline: 'Learning project: a booking platform with an AI agent.',
    role: 'Full-stack',
    summary:
      'A personal learning project: a full-stack tutoring marketplace I built to learn and practise backend architecture. A tutoring booking platform with an agentic AI assistant that answers from the help center and completes bookings through tool calling, behind an AI gateway on Amazon Bedrock. The tutor dashboard is an Angular single-page application on a service-based NestJS backend, shipped as containers through CI/CD.',
    highlights: [
      'Angular SPA tutor dashboard (NgRx, RxJS)',
      'Automated unit and end-to-end tests',
      'NestJS API over REST (OpenAPI), GraphQL and gRPC',
      'Elixir notification service fed by Kafka events',
      'Docker images deployed to AWS ECS Fargate',
      'GitHub Actions with OIDC, a migration gate and smoke checks',
    ],
    stack: [
      'Angular',
      'NgRx',
      'NestJS',
      'PostgreSQL',
      'Amazon Bedrock',
      'Docker',
      'AWS',
      'GitHub Actions',
      'GraphQL',
      'gRPC',
      'Kafka',
      'Elixir',
    ],
    aiHighlights: [
      'One assistant answers from the help center (RAG) and completes bookings through tool calling',
      'Tools run on the server, and every write needs the user’s confirmation first',
      'AI gateway on Amazon Bedrock: rate limits, token budgets, fallback model and cost log',
    ],
    aiSolutions: [
      {
        name: 'AI chat assistant',
        description:
          'One chat that answers questions and books lessons: it searches tutors, checks availability, and books, lists or cancels lessons through tool calling.',
      },
      {
        name: 'Confirm before booking',
        description:
          'Bookings and cancellations wait for the user’s OK, using a single-use token that expires in 5 minutes.',
      },
      {
        name: 'Help center answers (RAG)',
        description:
          'Answers from the help articles using Titan embeddings and S3 Vectors, and says it doesn’t know when nothing matches.',
      },
      {
        name: 'AI gateway',
        description:
          'One entry point to AWS Bedrock with model fallback, streaming, rate limits, token budgets, caching and cost logging.',
      },
      {
        name: 'Claude Code plugin',
        description: 'A commit-message command and a code-review agent for the monorepo.',
      },
    ],
    platforms: ['web'],
    featured: true,
    learning: true,
    links: [
      {
        label: 'Marketplace (demo)',
        href: 'https://tutorhub-marketplace.vercel.app/en',
        kind: 'live',
      },
      {
        label: 'Tutor dashboard',
        href: 'https://tutorhub-dashboard-nine.vercel.app/',
        kind: 'dashboard',
      },
      {
        label: 'Storybook',
        href: 'https://tutorhub-storybook.vercel.app/',
        kind: 'storybook',
      },
      {
        label: 'npm: tutorhub-slot-engine',
        href: 'https://www.npmjs.com/package/tutorhub-slot-engine',
        kind: 'npm',
      },
    ],
    media: [
      {
        type: 'browser',
        src: '/screenshots/tutorhub.png',
        alt: 'Screenshot of the TutorHub tutoring marketplace.',
      },
      {
        type: 'tablet',
        src: '/screenshots/tutorhub-tablet.png',
        alt: 'The TutorHub tutoring marketplace on a tablet.',
      },
      {
        type: 'phone',
        src: '/screenshots/tutorhub-mobile.png',
        alt: 'The TutorHub tutoring marketplace on a phone.',
      },
    ],
  },
];

/** Featured (flagship) projects render first as large cards. */
export const featuredProjects = projects.filter((p) => p.featured && !p.learning);

/** Remaining projects render as compact cards. */
export const compactProjects = projects.filter((p) => !p.featured && !p.learning);

/** Learning projects render last, after the client and employer work. */
export const learningProjects = projects.filter((p) => p.learning);

/** Number of stack tags a card shows; the detail page lists them all. */
export const CARD_STACK_LIMIT = 6;

export function projectHref(project: Pick<Project, 'slug'>): string {
  return `/projects/${project.slug}`;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** The project after this one, wrapping around — for the "next project" link. */
export function getNextProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
