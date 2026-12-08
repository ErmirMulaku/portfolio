'use client';

import { Award, ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { profile } from '@/content/profile';
import { skillCategories, skillsIn } from '@/content/skills';
import { staggerContainer } from '@/lib/motion';
import { Reveal } from '@/components/ui/reveal';
import { SectionLabel } from '@/components/ui/section-label';
import { CategoryFilter, type SkillFilter } from './category-filter';
import { SkillCard } from './skill-card';

export function SkillsSection() {
  const [filter, setFilter] = useState<SkillFilter>('all');
  const prefersReduced = useReducedMotion();
  const highlighted = skillCategories.find((c) => c.id === filter);
  const trackRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 1);
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 1);
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener('resize', updateEdges);
    return () => window.removeEventListener('resize', updateEdges);
  }, [updateEdges]);

  /** Scrolls the track horizontally only, so the page itself never jumps. */
  const scrollTrackTo = (left: number) => {
    trackRef.current?.scrollTo({ left, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.querySelector('li');
    if (!track || !card) return;
    scrollTrackTo(track.scrollLeft + direction * (card.offsetWidth + 16));
  };

  const handleFilter = (next: SkillFilter) => {
    setFilter(next);
    const track = trackRef.current;
    if (!track) return;
    const card =
      next === 'all' ? null : track.querySelector<HTMLElement>(`[data-category="${next}"]`);
    const offset = card
      ? card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft
      : 0;
    scrollTrackTo(offset);
  };

  return (
    <section id="skills" className="scroll-mt-24 border-t border-border py-24 md:py-32">
      <div className="container-page">
        <Reveal>
          <SectionLabel index="03">Skills &amp; stack</SectionLabel>
          <h2 className="mt-4 max-w-2xl text-section-title font-medium text-fg">
            Full-stack, from interface to infrastructure.
          </h2>
        </Reveal>

        <Reveal className="mt-12">
          <CategoryFilter categories={skillCategories} active={filter} onChange={handleFilter} />
        </Reveal>

        <p className="sr-only" aria-live="polite">
          {highlighted ? `Highlighting ${highlighted.title}` : ''}
        </p>

        {/* Carousel: ~1 card on mobile, 2 on tablet, 3 on desktop; snaps per card. */}
        <motion.ul
          ref={trackRef}
          onScroll={updateEdges}
          aria-label="Skill categories"
          className="relative mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          variants={staggerContainer}
          initial={prefersReduced ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {skillCategories.map((category) => (
            <SkillCard
              key={category.id}
              category={category}
              skills={skillsIn(category.id)}
              active={filter === 'all' || filter === category.id}
            />
          ))}
        </motion.ul>
        <div className="mt-4 flex justify-end gap-2">
          {(
            [
              { direction: -1, label: 'Previous skills', Icon: ChevronLeft, enabled: canPrev },
              { direction: 1, label: 'Next skills', Icon: ChevronRight, enabled: canNext },
            ] as const
          ).map(({ direction, label, Icon, enabled }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              disabled={!enabled}
              onClick={() => step(direction)}
              className="grid size-9 place-items-center rounded-full border border-border text-fg-muted transition-colors duration-300 hover:border-border-strong hover:text-fg disabled:pointer-events-none disabled:opacity-40"
            >
              <Icon className="size-4" aria-hidden="true" />
            </button>
          ))}
        </div>
        {/* Certifications & education — hairline card pair. */}
        <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col bg-bg p-7 sm:p-8">
              <p className="section-label flex items-center gap-2">
                <Award className="size-4 text-accent" aria-hidden="true" />
                Certifications
              </p>
              <ul className="mt-5 space-y-3">
                {profile.certifications.map((cert) => (
                  <li key={cert.name} className="flex items-start gap-3 text-sm text-fg-muted">
                    <span
                      className="mt-[0.45rem] size-1 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>
                      {cert.name}
                      <span className="mt-0.5 block font-mono text-xs text-fg-subtle">
                        {cert.issuer} · {cert.year}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="flex h-full flex-col bg-bg p-7 sm:p-8">
              <p className="section-label flex items-center gap-2">
                <GraduationCap className="size-4 text-accent" aria-hidden="true" />
                Education
              </p>
              <p className="mt-5 text-base font-medium text-fg">{profile.education.degree}</p>
              <p className="mt-1 text-sm text-fg-muted">{profile.education.school}</p>
              <p className="mt-auto pt-5 font-mono text-xs text-fg-subtle">
                {profile.education.period}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
