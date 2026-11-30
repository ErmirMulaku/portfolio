import type { Skill } from '@/content/skills';

/** A skill chip: the name, led by a solid accent dot. */
export function SkillChip({ skill }: { skill: Skill }) {
  return (
    <span className="inline-flex max-w-full items-center gap-2 rounded-sm border border-border bg-surface/60 px-2.5 py-1.5 text-left font-mono text-xs leading-snug text-fg">
      <span aria-hidden="true" className="inline-block size-2 shrink-0 rounded-full bg-accent" />
      <span className="min-w-0 break-words">{skill.name}</span>
    </span>
  );
}
