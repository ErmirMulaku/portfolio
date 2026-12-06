import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react';
import {
  getNextProject,
  getProject,
  projectHref,
  projects,
  type Project,
} from '@/content/projects';
import { DeviceFrame } from '@/components/ui/device-frame';
import { LearningBadge } from '@/components/ui/learning-badge';
import { PlatformBadgeRow } from '@/components/ui/platform-badge';
import { ProjectLinks } from '@/components/ui/project-links';
import { Reveal } from '@/components/ui/reveal';
import { TechTag } from '@/components/ui/tech-tag';
import { Footer } from '@/components/footer';
import { hostFromUrl } from '@/lib/utils';

type Params = { slug: string };

// Every project page is generated at build time; unknown slugs are a 404.
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const path = projectHref(project);
  return {
    title: project.name,
    description: project.tagline,
    alternates: { canonical: path },
    openGraph: { title: project.name, description: project.tagline, url: path },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getNextProject(project.slug);

  return (
    <>
      <article id="top" className="pb-24 pt-28 md:pb-32 md:pt-36">
        <div className="container-page">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-fg-subtle transition-colors hover:text-fg"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All projects
          </Link>

          <ProjectHeader project={project} />
          <ProjectGallery project={project} />

          <div className="mt-16 grid gap-14 md:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-20">
            <Section title="Overview">
              <p className="text-base leading-relaxed text-fg-muted md:text-lg">
                {project.summary}
              </p>
            </Section>

            <Section title="Highlights">
              <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-fg-muted">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-accent"
                      aria-hidden="true"
                      strokeWidth={2.5}
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </Section>
          </div>

          {project.aiSolutions?.length ? (
            <Section title="AI solutions" className="mt-16 md:mt-20">
              <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
                {project.aiSolutions.map(({ name, description }) => (
                  <li key={name} className="flex items-start gap-3">
                    <Sparkles
                      className="mt-0.5 size-4 shrink-0 text-accent"
                      aria-hidden="true"
                      strokeWidth={2}
                    />
                    <div>
                      <h3 className="text-base font-medium text-fg">{name}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-fg-muted">{description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Section>
          ) : null}

          {/* Projects with a Built with row show their stack in the header instead. */}
          {project.builtWith ? null : (
            <Section title="Tech stack" className="mt-16 md:mt-20">
              <TagList items={project.stack} />
            </Section>
          )}

          <NextProject project={next} />
        </div>
      </article>
      <Footer />
    </>
  );
}

function ProjectHeader({ project }: { project: Project }) {
  return (
    <header className="mt-10 max-w-3xl">
      {project.learning ? (
        <div className="mb-6">
          <LearningBadge />
          <p className="mt-3 text-sm text-fg-muted">
            Tutors and reviews on the live marketplace are sample data.
          </p>
        </div>
      ) : null}
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
        <h1 className="font-sans text-4xl font-semibold tracking-tight text-fg md:text-6xl">
          {project.name}
        </h1>
        {project.timeframe ? (
          <span className="font-mono text-sm text-fg-subtle">{project.timeframe}</span>
        ) : null}
      </div>
      <p className="mt-3 font-mono text-xs uppercase tracking-wider text-accent">{project.role}</p>
      <p className="mt-6 text-pretty text-lg leading-relaxed text-fg-muted md:text-xl">
        {project.tagline}
      </p>
      {project.builtWith ? <BuiltWithRow builtWith={project.builtWith} /> : null}
      <PlatformBadgeRow platforms={project.platforms} className="mt-6" />
      {project.links.length ? <ProjectLinks className="mt-8" links={project.links} /> : null}
    </header>
  );
}

/** Screenshots: the desktop browser frame full width, then tablet and phone frames below it. */
function ProjectGallery({ project }: { project: Project }) {
  const browser = project.media?.find((m) => m.type === 'browser');
  const tablets = project.media?.filter((m) => m.type === 'tablet') ?? [];
  const phones = project.media?.filter((m) => m.type === 'phone') ?? [];
  const host = project.links[0] ? hostFromUrl(project.links[0].href) : undefined;

  return (
    <div className="mt-14 flex flex-col gap-10 md:mt-16 md:gap-14">
      <Reveal y={28}>
        <DeviceFrame
          variant="browser"
          host={host}
          src={browser?.src}
          label={browser?.alt ?? `${project.name} preview`}
          sizes="(max-width: 1024px) 100vw, 1200px"
        />
      </Reveal>
      {tablets.length || phones.length ? (
        <Reveal y={28}>
          <div className="flex items-end justify-center gap-4 sm:gap-8 md:gap-12">
            {tablets.map((tablet) => (
              <DeviceFrame
                key={tablet.src}
                variant="tablet"
                src={tablet.src}
                label={tablet.alt}
                sizes="(max-width: 640px) 55vw, 360px"
                className="mx-0 w-[58%] sm:w-full"
              />
            ))}
            {phones.map((phone) => (
              <DeviceFrame
                key={phone.src}
                variant="phone"
                src={phone.src}
                label={phone.alt}
                sizes="(max-width: 640px) 30vw, 200px"
                className="mx-0 w-[30%] max-w-[200px] sm:w-full"
              />
            ))}
          </div>
        </Reveal>
      ) : null}
    </div>
  );
}

function TagList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((tech) => (
        <li key={tech}>
          <TechTag>{tech}</TechTag>
        </li>
      ))}
    </ul>
  );
}

/** Main technologies per layer, as a compact row under the tagline. */
function BuiltWithRow({ builtWith }: { builtWith: NonNullable<Project['builtWith']> }) {
  const groups = [
    { label: 'Frontend', items: builtWith.frontend },
    { label: 'Backend', items: builtWith.backend },
    { label: 'AI', items: builtWith.ai ?? [] },
  ].filter((g) => g.items.length);

  return (
    <div className="mt-8">
      <h2 className="font-mono text-xs uppercase tracking-wider text-fg-subtle">Built with</h2>
      <dl className="mt-3 flex flex-wrap gap-x-10 gap-y-4">
        {groups.map(({ label, items }) => (
          <div key={label}>
            <dt className="font-mono text-[0.7rem] uppercase tracking-wider text-accent">
              {label}
            </dt>
            <dd className="mt-1 text-base text-fg">{items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Section({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal as="section" className={className}>
      <h2 className="mb-6 font-mono text-xs uppercase tracking-wider text-fg-subtle">{title}</h2>
      {children}
    </Reveal>
  );
}

function NextProject({ project }: { project: Project }) {
  return (
    <Link
      href={projectHref(project)}
      className="group mt-20 flex items-center justify-between gap-6 border-t border-border pt-10 md:mt-28"
    >
      <span>
        <span className="block font-mono text-xs uppercase tracking-wider text-fg-subtle">
          Next project
        </span>
        <span className="mt-2 block font-sans text-2xl font-semibold tracking-tight text-fg transition-colors group-hover:text-accent md:text-3xl">
          {project.name}
        </span>
      </span>
      <ArrowRight
        className="size-6 shrink-0 text-fg-subtle transition-all group-hover:translate-x-1 group-hover:text-accent"
        aria-hidden="true"
      />
    </Link>
  );
}
