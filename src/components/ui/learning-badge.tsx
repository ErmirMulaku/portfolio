import { BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Pill marking a personal learning project; same style as the platform badges. */
export function LearningBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-elevated px-2.5 py-1',
        'font-mono text-[0.7rem] uppercase tracking-wider text-fg-muted',
        className,
      )}
    >
      <BookOpen className="size-3.5 text-accent" aria-hidden="true" strokeWidth={2} />
      Learning project
    </span>
  );
}
