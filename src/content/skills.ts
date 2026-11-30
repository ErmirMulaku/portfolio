import {
  Bot,
  Braces,
  BrainCircuit,
  Cloud,
  Database,
  FlaskConical,
  PanelsTopLeft,
  Server,
  ShieldCheck,
  TerminalSquare,
  type LucideIcon,
} from 'lucide-react';

/**
 * Skills & stack content — the "03 — Skills & stack" section renders entirely from
 * this file. Groups and entries mirror the résumé's "Core skills" (public/resume.pdf);
 * keep the two in sync and don't add anything the résumé doesn't list.
 *
 * To add a skill, add one line to `skills`, e.g.
 *   { name: 'Vitest', category: 'testing' },
 */

export type SkillCategoryId =
  | 'languages'
  | 'agentic-ai'
  | 'ai-platforms'
  | 'ai-production'
  | 'frontend'
  | 'backend'
  | 'data'
  | 'cloud'
  | 'testing'
  | 'ai-tools';

/** Slugs of projects in projects.ts — used to link an employer to its project card. */
export type ProjectSlug = 'eduwo' | 'scan2order' | 'tutorhub' | 'spicy-analytics' | 'three60-music';

export type Skill = {
  name: string;
  category: SkillCategoryId;
};

export type SkillCategory = {
  id: SkillCategoryId;
  title: string;
  /** Short label for the filter pill. */
  filterLabel: string;
  description: string;
  icon: LucideIcon;
  /** Wide cards span two bento columns (tablet + desktop). */
  size: 'wide' | 'narrow';
};

// Order = résumé order = bento order. Desktop rows:
// [languages, agentic-ai, ai-platforms, ai-production] [frontend, backend, data] [cloud, testing, ai-tools].
export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming languages',
    filterLabel: 'Languages',
    description: 'What I write in day to day, and what I learned at university.',
    icon: Braces,
    size: 'narrow',
  },
  {
    id: 'agentic-ai',
    title: 'Agentic AI',
    filterLabel: 'Agentic AI',
    description: 'Agents that use tools and answer from real data.',
    icon: Bot,
    size: 'narrow',
  },
  {
    id: 'ai-platforms',
    title: 'AI platforms',
    filterLabel: 'AI platforms',
    description: 'The models and platforms behind the AI features.',
    icon: BrainCircuit,
    size: 'narrow',
  },
  {
    id: 'ai-production',
    title: 'AI in production',
    filterLabel: 'AI in production',
    description: 'What keeps AI output reliable once real users depend on it.',
    icon: ShieldCheck,
    size: 'narrow',
  },
  {
    id: 'frontend',
    title: 'Frontend & SPA',
    filterLabel: 'Frontend',
    description: 'Single-page applications and the frameworks behind them.',
    icon: PanelsTopLeft,
    size: 'narrow',
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    filterLabel: 'Backend',
    description: 'Frameworks, API styles and the services behind the apps.',
    icon: Server,
    size: 'wide',
  },
  {
    id: 'data',
    title: 'Databases',
    filterLabel: 'Databases',
    description: 'Relational databases and caching.',
    icon: Database,
    size: 'narrow',
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    filterLabel: 'Cloud',
    description: 'Where products are built, deployed and hosted.',
    icon: Cloud,
    size: 'wide',
  },
  {
    id: 'testing',
    title: 'Testing & security',
    filterLabel: 'Testing',
    description: 'Unit and end-to-end tests, and security checks in review.',
    icon: FlaskConical,
    size: 'narrow',
  },
  {
    id: 'ai-tools',
    title: 'AI development tools',
    filterLabel: 'AI tools',
    description: 'The AI coding tools I work with every day.',
    icon: TerminalSquare,
    size: 'narrow',
  },
];

// One line per skill, worded as on the résumé.
// prettier-ignore
export const skills: Skill[] = [
  // Programming languages
  { name: 'Python', category: 'languages' },
  { name: 'TypeScript', category: 'languages' },
  { name: 'JavaScript', category: 'languages' },
  { name: 'PHP', category: 'languages' },
  { name: 'C# / .NET (university)', category: 'languages' },
  { name: 'Java (university)', category: 'languages' },

  // Agentic AI
  { name: 'LLM agents', category: 'agentic-ai' },
  { name: 'Tool calling', category: 'agentic-ai' },
  { name: 'RAG', category: 'agentic-ai' },
  { name: 'Embeddings', category: 'agentic-ai' },
  { name: 'Structured output', category: 'agentic-ai' },

  // AI platforms
  { name: 'OpenAI (GPT-4o, vision)', category: 'ai-platforms' },
  { name: 'Amazon Bedrock', category: 'ai-platforms' },
  { name: 'Claude', category: 'ai-platforms' },

  // AI in production
  { name: 'Output validation', category: 'ai-production' },
  { name: 'Model fallbacks', category: 'ai-production' },
  { name: 'Cost & token control', category: 'ai-production' },
  { name: 'Human-in-the-loop review', category: 'ai-production' },

  // Frontend & SPA
  { name: 'Angular', category: 'frontend' },
  { name: 'NgRx', category: 'frontend' },
  { name: 'RxJS', category: 'frontend' },
  { name: 'React', category: 'frontend' },
  { name: 'Next.js', category: 'frontend' },

  // Backend & APIs
  { name: 'Flask', category: 'backend' },
  { name: 'NestJS', category: 'backend' },
  { name: 'Laravel', category: 'backend' },
  { name: 'REST APIs (OpenAPI)', category: 'backend' },
  { name: 'GraphQL', category: 'backend' },
  { name: 'gRPC', category: 'backend' },
  { name: 'Microservices', category: 'backend' },

  // Databases
  { name: 'PostgreSQL', category: 'data' },
  { name: 'MySQL', category: 'data' },
  { name: 'Redis', category: 'data' },

  // Cloud & DevOps
  { name: 'AWS (ECS Fargate, ECR, Bedrock)', category: 'cloud' },
  { name: 'Google Cloud Run', category: 'cloud' },
  { name: 'Docker', category: 'cloud' },
  { name: 'GitHub Actions CI/CD', category: 'cloud' },

  // Testing & security
  { name: 'Jest', category: 'testing' },
  { name: 'Playwright', category: 'testing' },
  { name: 'Cypress', category: 'testing' },
  { name: 'Secure code review', category: 'testing' },

  // AI development tools
  { name: 'Claude Code', category: 'ai-tools' },
  { name: 'GitHub Copilot', category: 'ai-tools' },
];

export function skillsIn(category: SkillCategoryId): Skill[] {
  return skills.filter((s) => s.category === category);
}
