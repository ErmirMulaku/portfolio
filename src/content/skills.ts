import {
  BrainCircuit,
  Cloud,
  Database,
  FlaskConical,
  MonitorSmartphone,
  PanelsTopLeft,
  Server,
  type LucideIcon,
} from 'lucide-react';

/**
 * Skills & stack content — the "03 — Skills & stack" section renders entirely from
 * this file. Nothing invented: every entry is on the résumé or in projects.ts.
 *
 * To add a skill, add one line to `skills`, e.g.
 *   { name: 'Vitest', category: 'testing' },
 */

export type SkillCategoryId =
  'ai' | 'frontend' | 'backend' | 'mobile' | 'data' | 'testing' | 'cloud';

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
  /** Wide cards span two bento columns (tablet + desktop); full cards span the whole row. */
  size: 'full' | 'wide' | 'narrow';
};

// Order = bento order. Desktop rows: [ai] [frontend, backend] [mobile, data, testing, cloud].
export const skillCategories: SkillCategory[] = [
  {
    id: 'ai',
    title: 'AI',
    filterLabel: 'AI',
    description: 'Models, platforms and tools behind the AI features I ship.',
    icon: BrainCircuit,
    size: 'full',
  },
  {
    id: 'frontend',
    title: 'Frontend',
    filterLabel: 'Frontend',
    description: 'Frameworks for fast, accessible, multilingual interfaces.',
    icon: PanelsTopLeft,
    size: 'wide',
  },
  {
    id: 'backend',
    title: 'Backend',
    filterLabel: 'Backend',
    description: 'Runtimes and frameworks behind the APIs and services.',
    icon: Server,
    size: 'wide',
  },
  {
    id: 'mobile',
    title: 'Mobile & desktop',
    filterLabel: 'Mobile',
    description: 'Cross-platform apps for the App Store, Google Play and desktop.',
    icon: MonitorSmartphone,
    size: 'narrow',
  },
  {
    id: 'data',
    title: 'Databases',
    filterLabel: 'Databases',
    description: 'Relational databases and the ORM on top.',
    icon: Database,
    size: 'narrow',
  },
  {
    id: 'testing',
    title: 'Testing',
    filterLabel: 'Testing',
    description: 'Unit, component and end-to-end test frameworks.',
    icon: FlaskConical,
    size: 'narrow',
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    filterLabel: 'Cloud',
    description: 'Where products are built, deployed and hosted.',
    icon: Cloud,
    size: 'narrow',
  },
];

// One line per skill — frameworks and tools only, no concepts or practices.
// prettier-ignore
export const skills: Skill[] = [
  // AI
  { name: 'OpenAI', category: 'ai' },
  { name: 'Amazon Bedrock', category: 'ai' },
  { name: 'Claude', category: 'ai' },
  { name: 'Claude Code', category: 'ai' },
  { name: 'GitHub Copilot', category: 'ai' },

  // Frontend
  { name: 'React', category: 'frontend' },
  { name: 'Next.js', category: 'frontend' },
  { name: 'Angular', category: 'frontend' },
  { name: 'Vue.js', category: 'frontend' },

  // Backend
  { name: 'Node.js', category: 'backend' },
  { name: 'NestJS', category: 'backend' },
  { name: 'Laravel', category: 'backend' },
  { name: 'C#', category: 'backend' },
  { name: 'Java', category: 'backend' },

  // Mobile & desktop
  { name: 'React Native', category: 'mobile' },
  { name: 'Electron', category: 'mobile' },

  // Databases
  { name: 'PostgreSQL', category: 'data' },
  { name: 'MySQL', category: 'data' },
  { name: 'MariaDB', category: 'data' },
  { name: 'Prisma', category: 'data' },

  // Testing
  { name: 'Jest', category: 'testing' },
  { name: 'Playwright', category: 'testing' },
  { name: 'Cypress', category: 'testing' },

  // Cloud & DevOps
  { name: 'AWS', category: 'cloud' },
  { name: 'Vercel', category: 'cloud' },
  { name: 'Docker', category: 'cloud' },
  { name: 'GitHub Actions', category: 'cloud' },
];

export function skillsIn(category: SkillCategoryId): Skill[] {
  return skills.filter((s) => s.category === category);
}
