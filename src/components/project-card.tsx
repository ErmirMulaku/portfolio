import Link from 'next/link';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { CARD_STACK_LIMIT, projectHref, type Project } from '@/content/projects';
import { DeviceFrame } from '@/components/ui/device-frame';
import { LearningBadge } from '@/components/ui/learning-badge';
import { PlatformBadgeRow } from '@/components/ui/platform-badge';
import { ProjectLinks } from '@/components/ui/project-links';
import { TechTag } from '@/components/ui/tech-tag';
import { cn, hostFromUrl } from '@/lib/utils';

function primaryHost(project: Project): string {
  const primary = project.links[0]?.href;
  return primary ? hostFromUrl(primary) : '';
}

/**
 * Media block: the desktop browser frame, with the tablet and phone screenshots laid
 * over its bottom-right corner. S2O (no tablet) shows its two app screens there.
 */
function ProjectMedia({ project, compact = false }: { project: Project; compact?: boolean }) {
  const browser = project.media?.find((m) => m.type === 'browser');
  const tablets = project.media?.filter((m) => m.type === 'tablet') ?? [];
  const phones = project.media?.filter((m) => m.type === 'phone') ?? [];
  const host = primaryHost(project);
  // With a tablet beside it the phone stays small; on its own it can be bigger.
  const phoneWidth = tablets.length
    ? compact
      ? 'w-[14%] min-w-[42px] max-w-[72px]'
      : 'w-[15%] min-w-[50px] max-w-[88px]'
    : 'w-[24%] min-w-[84px] max-w-[120px]';
  const tabletWidth = compact
    ? 'w-[27%] min-w-[78px] max-w-[140px]'
    : 'w-[29%] min-w-[96px] max-w-[176px]';

  return (
    <div className="relative transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]">
      <DeviceFrame
        variant="browser"
        host={host}
        src={browser?.src}
        label={browser?.alt ?? `${project.name} preview`}
      />
      {tablets.length || phones.length ? (
        <div
          className={cn(
            'absolute right-0 flex items-end justify-end',
            compact
              ? '-bottom-5 w-full gap-2 sm:-right-2'
              : '-bottom-6 w-full gap-2 sm:-right-4 sm:gap-3',
          )}
        >
          {tablets.map((tablet) => (
            <div key={tablet.src} className={tabletWidth}>
              <DeviceFrame
                variant="tablet"
                src={tablet.src}
                label={tablet.alt}
                sizes="176px"
                small
              />
            </div>
          ))}
          {phones.map((phone) => (
            <div key={phone.src} className={phoneWidth}>
              <DeviceFrame
                variant="phone"
                src={phone.src}
                label={phone.alt}
                sizes="120px"
                small={tablets.length > 0}
              />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Project title. The title links to the project's detail page, and its ::after covers
 * the whole (relatively positioned) card — so clicking anywhere on the card opens the
 * detail page, while screen readers and keyboard focus still get a single, properly
 * labelled link. The external links (Visit, App Store, …) sit above it (`relative z-10`)
 * and open the live product instead.
 */
function ProjectTitle({ project, className }: { project: Project; className?: string }) {
  return (
    <h3 className={className}>
      <Link
        href={projectHref(project)}
        className="transition-colors duration-300 after:absolute after:inset-0 after:z-[1] after:content-[''] group-hover:text-accent"
      >
        {project.name}
      </Link>
    </h3>
  );
}

/** Visual cue that the card opens a detail page. Decorative: the title is the link. */
function DetailsCue() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-subtle transition-colors duration-300 group-hover:text-fg"
    >
      View details
      <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
    </span>
  );
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
      {items.map((h) => (
        <li key={h} className="flex items-start gap-2 text-sm text-fg-muted">
          <Check
            className="mt-0.5 size-4 shrink-0 text-accent"
            aria-hidden="true"
            strokeWidth={2.5}
          />
          <span>{h}</span>
        </li>
      ))}
    </ul>
  );
}

/** The few AI points worth a recruiter's glance; the detail page lists them all. */
function AiHighlights({ items }: { items: string[] }) {
  return (
    <div className="rounded-lg border border-[color-mix(in_srgb,var(--accent)_22%,transparent)] bg-[color-mix(in_srgb,var(--accent)_5%,transparent)] px-4 py-3.5">
      <p className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-wider text-accent">
        <Sparkles className="size-3.5" aria-hidden="true" strokeWidth={2} />
        AI
      </p>
      <ul className="mt-2.5 flex flex-col gap-1.5">
        {items.map((item) => (
          <li key={item} className="text-sm leading-snug text-fg">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Large flagship card (SPEC §5). Alternates media side by index for rhythm. */
export function FeaturedProjectCard({ project, index }: { project: Project; index: number }) {
  const mediaRight = index % 2 === 0;

  return (
    <article
      id={project.slug}
      className="bg-surface/40 group relative scroll-mt-24 rounded-xl border border-border p-6 transition-colors duration-300 hover:border-border-strong hover:bg-surface sm:p-8 lg:p-10"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Content */}
        <div className={cn('order-2', mediaRight ? 'lg:order-1' : 'lg:order-2')}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <ProjectTitle
              project={project}
              className="font-sans text-2xl font-semibold tracking-tight text-fg sm:text-3xl"
            />
            {project.timeframe ? (
              <span className="font-mono text-xs text-fg-subtle">{project.timeframe}</span>
            ) : null}
            {project.learning ? <LearningBadge /> : null}
          </div>

          <p className="mt-1 font-mono text-xs uppercase tracking-wider text-accent">
            {project.role}
          </p>

          <p className="mt-4 text-base leading-relaxed text-fg-muted">{project.summary}</p>

          <div className="mt-6">
            <PlatformBadgeRow platforms={project.platforms} />
          </div>

          <div className="mt-6">
            <Highlights items={project.highlights} />
          </div>

          {project.aiHighlights?.length ? (
            <div className="mt-6">
              <AiHighlights items={project.aiHighlights} />
            </div>
          ) : null}

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.stack.slice(0, CARD_STACK_LIMIT).map((tech) => (
              <li key={tech}>
                <TechTag>{tech}</TechTag>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <ProjectLinks className="relative z-10" links={project.links} />
            <DetailsCue />
          </div>
        </div>

        {/* Media */}
        <div
          className={cn('order-1 px-2 pb-6 pt-2 sm:pb-2', mediaRight ? 'lg:order-2' : 'lg:order-1')}
        >
          <ProjectMedia project={project} />
        </div>
      </div>
    </article>
  );
}

/** Compact card for supporting projects (SPEC §5 ordering rule). */
export function CompactProjectCard({ project }: { project: Project }) {
  return (
    <article
      id={project.slug}
      className="bg-surface/40 group relative flex h-full scroll-mt-24 flex-col rounded-xl border border-border p-6 transition-all duration-300 hover:-translate-y-1 hover:border-border-strong hover:bg-surface"
    >
      {/* Bottom padding leaves room for the tablet/phone overlapping the screenshot. */}
      <div className="mb-6 px-1 pb-5 pt-1">
        <ProjectMedia project={project} compact />
      </div>

      <ProjectTitle
        project={project}
        className="font-sans text-xl font-semibold tracking-tight text-fg"
      />
      <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-wider text-accent">
        {project.role}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-fg-muted">{project.tagline}</p>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 4).map((tech) => (
          <li key={tech}>
            <TechTag>{tech}</TechTag>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
        <ProjectLinks className="relative z-10" links={project.links} />
        <DetailsCue />
      </div>
    </article>
  );
}
