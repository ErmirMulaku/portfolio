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
    'Results-driven Software Engineer and AI Solutions Engineer with 5+ years of experience designing, building and deploying production software across web, mobile and desktop. Proven at translating complex business requirements into scalable, secure and high-performance systems, and at owning products end to end — from architecture and API design through frontend, backend and deployment.',
    'Brings hands-on expertise in engineering AI solutions inside real products: recommendation engines, chat assistants, agents that take actions through tool calling, retrieval-based help centers and document reading from photos, all shipped with safeguards and human review. Combines deep full-stack proficiency in TypeScript, React, Next.js, Node.js and Laravel with clear communication with product teams and stakeholders, and a solutions-oriented mindset.',
  ],
} as const;

export type Profile = typeof profile;
