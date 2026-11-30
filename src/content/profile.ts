export type SocialLink = {
  label: string;
  href: string;
};

export type Certification = {
  name: string;
  issuer: string;
  year: string;
};

/**
 * Profile content — name, headline, socials, education. Skills live in skills.ts.
 * All copy is accurate to the résumé / live products. See SPEC §1, §6, §7.
 */
export const profile = {
  name: 'Ermir Mulaku',
  monogram: 'EM',
  role: 'Software Engineer',
  location: 'Pristina, Kosovo',
  availableForWork: true,
  availabilityNote: 'Available for work — open to remote / relocation',

  // Hero. NOTE: "Senior" is intentionally absent from the headline (SPEC §1).
  headline: 'Software engineer building and deploying products across web, mobile & desktop.',

  email: 'ermirmulaku4@gmail.com',

  socials: {
    github: { label: 'GitHub', href: 'https://github.com/ErmirMulaku' } as SocialLink,
    linkedin: {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/ermir-mulaku-42059a137/',
    } as SocialLink,
  },

  resumeHref: '/resume.pdf',

  certifications: [
    { name: 'Advanced React Component Patterns', issuer: 'Udemy', year: '2022' },
    { name: 'Functional Programming in JavaScript', issuer: 'Udemy', year: '2023' },
    { name: 'Advanced JavaScript & React', issuer: 'Beetroot Academy', year: '2021' },
  ] as Certification[],

  education: {
    degree: 'BSc Computer Science',
    school: 'University of Prishtina "Hasan Prishtina"',
    period: '2017 – 2021',
  },

  // About narrative — SPEC §4.7.
  about: [
    'Software engineer with 5+ years of professional experience building web applications end to end: single-page applications in Angular and React, the RESTful APIs and services behind them, and their delivery through containers and CI/CD.',
    'My recent focus is applied and agentic AI in production: LLM agents with tool calling, retrieval-augmented generation and AI-driven automation of business processes, engineered with the validation, fallbacks, cost controls and human oversight that business use requires. I work AI-native with Claude Code every day and enjoy turning stakeholder requirements into maintainable, secure software.',
  ],
} as const;

export type Profile = typeof profile;
