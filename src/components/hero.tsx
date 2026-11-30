'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { profile } from '@/content/profile';
import { EASE_OUT } from '@/lib/motion';
import { HeroTerminal } from './hero-terminal';

export function Hero() {
  const prefersReduced = useReducedMotion();

  // Staggered entrance for the hero (SPEC §2.2). Reduced-motion → no transform.
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: prefersReduced ? 0 : 0.12, delayChildren: 0.1 } },
  };
  const item = prefersReduced
    ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.4 } } }
    : {
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
      };

  return (
    <section id="top" className="relative pt-32 md:pt-40">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,29rem)]">
        <motion.div variants={container} initial="hidden" animate="visible" className="max-w-4xl">
          {/* Availability status */}
          <motion.div variants={item}>
            <span className="bg-surface/60 inline-flex items-center gap-2.5 rounded-full border border-border px-3.5 py-1.5 font-mono text-xs text-fg-muted">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-pulse-dot rounded-full bg-accent" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {profile.availabilityNote}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="mt-7 text-balance font-sans text-display font-medium text-fg"
          >
            {profile.headline}
          </motion.h1>

          {/* CTAs */}
          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-accent-contrast transition-transform hover:-translate-y-0.5"
            >
              View work
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-medium text-fg transition-colors hover:border-border-strong hover:bg-surface"
            >
              Get in touch
              <ArrowUpRight
                className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={profile.resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
            >
              <FileText className="size-4" aria-hidden="true" />
              <span className="link-underline">Résumé (PDF)</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Right-side visual — fills the empty half on wide screens; hidden on small ones. */}
        <div className="hidden lg:block">
          <HeroTerminal />
        </div>
      </div>
    </section>
  );
}
