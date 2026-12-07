import type { ProjectSlug } from './skills';

/**
 * Work history for the Experience timeline. Titles, dates and bullets mirror the
 * résumé (public/resume.pdf) — keep the two in sync and don't embellish.
 * Wrap the key fact of a bullet in **double asterisks** to bold it.
 */

export type Role = {
  title: string;
  start: string;
  /** Omit for the current role. */
  end?: string;
  /** Length of a finished role, e.g. "4 yrs". Kept static so it never goes stale. */
  duration?: string;
  highlights: string[];
  stack: string[];
};

export type Employer = {
  company: string;
  location: string;
  /** Links the company to its card in the work section. */
  projectSlug?: ProjectSlug;
  /** Most recent role first. */
  roles: Role[];
};

export const experience: Employer[] = [
  {
    company: 'eduwo',
    location: 'Prishtina, Kosovo · Hybrid',
    projectSlug: 'eduwo',
    roles: [
      {
        title: 'Software Engineer',
        start: 'Jul 2025',
        end: 'Nov 2026',
        highlights: [
          'Delivered eduwo’s **AI capabilities end to end** in Python and TypeScript: a RAG course-advisor chat, AI course matching that recommends best-fit courses from each user’s goals, and admin tools where AI discovers courses on provider websites and creates or updates them.',
          '**Digitalized a manual business process:** course data that the team used to enter by hand is now extracted by AI, validated automatically and approved by a person before publication; added a guard after one malformed model response broke a whole bulk import.',
          'Built the **Python AI service** (Flask, Gunicorn, Docker) behind these features, with embeddings and FAISS vector search, in a service-based platform of Laravel APIs and Next.js frontends.',
          '**Co-built eduwo’s agentic development workflow** with the lead engineer: Claude Code agents implement issues as pull requests (locally, via @claude in GitHub and in an unattended night pipeline). I wrote agent rules and skills, and **reviewed and merged about 220 AI-written PRs across 9 repositories**, checking each for data exposure, weakened auth, prompt injection and cost.',
          '**Designed and documented the REST APIs** behind my features and shipped them as Docker containers through CI/CD to development, staging and production; owned quality with Jest, Playwright E2E and production monitoring.',
        ],
        stack: [
          'Python',
          'TypeScript',
          'Flask',
          'FAISS',
          'OpenAI',
          'Laravel',
          'Next.js',
          'Docker',
          'Playwright',
        ],
      },
      {
        title: 'Frontend Developer',
        start: 'Jul 2021',
        end: 'Jul 2025',
        duration: '4 yrs',
        highlights: [
          'Developed complex **single-page applications** in React and TypeScript, with a strong focus on performance, usability and reusable, maintainable components.',
          'Built **course search and discovery** over a large catalogue, with server-side pagination and fast, responsive filtering.',
          '**Shaped API design with the backend team:** defined and documented the REST interfaces for new features, and built a Next.js API layer between the frontend and backend services.',
          'Drove **data-informed product decisions** by implementing A/B tests and using product analytics to decide what to build and improve next.',
        ],
        stack: ['React', 'TypeScript', 'Next.js', 'REST APIs', 'A/B testing'],
      },
    ],
  },
  {
    company: 'Kutia',
    location: 'Prishtina, Kosovo',
    roles: [
      {
        title: 'Intern Front-End Developer',
        start: 'Feb 2021',
        end: 'Jun 2021',
        duration: '5 mos',
        highlights: [
          'Built responsive, accessible UI components inside a cross-functional product team.',
        ],
        stack: ['JavaScript', 'React', 'HTML5', 'CSS3', 'Git'],
      },
    ],
  },
];
