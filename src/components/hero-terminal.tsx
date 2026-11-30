'use client';

import { useEffect, useState, type PointerEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { projects, type Platform } from '@/content/projects';

const PLATFORM_LABEL: Record<Platform, string> = {
  web: 'web',
  ios: 'iOS',
  android: 'Android',
  desktop: 'desktop',
};

const COMMAND = 'ship --all --prod';
const SPINNER = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];

// Timeline (ms from mount).
const TYPE_START = 700;
const TYPE_MS = 45;
const TYPE_END = TYPE_START + COMMAND.length * TYPE_MS;
const BUILD_GAP = 300;
const BUILD_MS = 1300;
const buildStart = (i: number) => TYPE_END + 300 + i * BUILD_GAP;
const BUILDS_END = buildStart(projects.length - 1) + BUILD_MS;
const SUMMARY_AT = BUILDS_END + 250;
const PROMPT_AT = SUMMARY_AT + 350;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const easeOut = (x: number) => 1 - (1 - x) ** 3;

/*
 * Right-hand visual for the hero: a "deploy" terminal that types a command and ships
 * every product to its real platforms (driven by projects.ts, so it never claims a
 * platform a product isn't on). Decorative — hidden from assistive tech; the same
 * facts live in the Projects section. Reduced motion → final state at once.
 */
export function HeroTerminal() {
  const prefersReduced = useReducedMotion();
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (prefersReduced) {
      setElapsed(Number.POSITIVE_INFINITY);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const e = now - t0;
      setElapsed(e);
      if (e < PROMPT_AT + 100) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [prefersReduced]);

  // Subtle 3D tilt that follows the pointer.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-7, 7]), {
    stiffness: 120,
    damping: 18,
  });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [6, -6]), {
    stiffness: 120,
    damping: 18,
  });
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onPointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  const typed = COMMAND.slice(0, Math.max(0, Math.floor((elapsed - TYPE_START) / TYPE_MS) + 1));
  const typing = elapsed < TYPE_END;
  const spinner = SPINNER[Math.floor(elapsed / 80) % SPINNER.length];
  const done = elapsed >= SUMMARY_AT;
  const platformCount = new Set(projects.flatMap((p) => p.platforms)).size;

  return (
    <div
      aria-hidden="true"
      className="relative select-none [perspective:1200px]"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <motion.div
        initial={{ opacity: 0, y: prefersReduced ? 0 : 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative"
      >
        {/* Glow — inside the card wrapper so it fades in with it. */}
        <div className="pointer-events-none absolute -inset-8 -z-10 rounded-[2rem] bg-[radial-gradient(ellipse_at_center,rgba(45,212,191,0.22),transparent_65%)] blur-2xl" />

        {/* Status chip floating over the corner */}
        <div
          className="absolute -right-3 -top-3 z-10 inline-flex items-center gap-2 rounded-full border border-border-strong bg-bg-elevated px-3 py-1.5 font-mono text-[11px] text-fg shadow-lg shadow-black/50"
          style={{ transform: 'translateZ(40px)' }}
        >
          <span
            className={`size-2 rounded-full ${done ? 'animate-pulse-dot bg-accent' : 'bg-amber-400'}`}
          />
          {done ? 'all systems live' : 'deploying…'}
        </div>

        {/* Gradient border */}
        <div className="rounded-2xl bg-[linear-gradient(140deg,rgba(45,212,191,0.55),rgba(255,255,255,0.07)_35%,rgba(255,255,255,0.04)_65%,rgba(45,212,191,0.35))] p-px shadow-2xl shadow-black/60">
          <div className="overflow-hidden rounded-[15px] bg-[#0c0e11] bg-[radial-gradient(ellipse_at_top,rgba(45,212,191,0.08),transparent_60%)]">
            {/* Title bar */}
            <div className="relative flex items-center border-b border-white/[0.06] px-4 py-3">
              <span className="flex gap-1.5">
                <span className="size-3 rounded-full bg-[#ff5f57]/80" />
                <span className="size-3 rounded-full bg-[#febc2e]/80" />
                <span className="size-3 rounded-full bg-[#28c840]/80" />
              </span>
              <span className="absolute left-1/2 -translate-x-1/2 font-mono text-[11px] text-fg-subtle">
                ermir@dev — deploy
              </span>
            </div>

            {/* Body — every line is laid out from the start so the card never changes height. */}
            <div className="space-y-3 px-5 py-5 font-mono text-[13px] leading-relaxed">
              <p className="text-fg">
                <span className="text-fg-subtle">~/products</span>{' '}
                <span className="text-accent">❯</span> <Command text={typed} />
                {typing && <Cursor />}
              </p>

              {projects.map((project, i) => {
                const start = buildStart(i);
                const shown = elapsed >= start;
                const progress = easeOut(clamp01((elapsed - start) / BUILD_MS));
                const built = progress >= 1;
                return (
                  <motion.div
                    key={project.slug}
                    initial={false}
                    animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : 6 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-3 ${built ? 'text-accent' : 'text-amber-300'}`}>
                        {built ? '✓' : spinner}
                      </span>
                      <span className="w-[8.25rem] shrink-0 text-fg">{project.slug}</span>
                      <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                        <span
                          className="absolute inset-y-0 left-0 rounded-full"
                          style={{
                            width: `${progress * 100}%`,
                            background:
                              'linear-gradient(90deg, rgba(45,212,191,0.35), rgb(45,212,191))',
                          }}
                        />
                      </span>
                      <span className="w-9 text-right text-[11px] tabular-nums text-fg-subtle">
                        {Math.round(progress * 100)}%
                      </span>
                    </div>
                    <p className="mt-1 pl-6 text-[11px] text-fg-subtle">
                      <span className="text-white/20">└─</span>{' '}
                      {project.platforms.map((p, j) => (
                        <span key={p}>
                          {j > 0 && <span className="text-white/20"> · </span>}
                          <span className={built ? 'text-fg-muted' : ''}>{PLATFORM_LABEL[p]}</span>
                        </span>
                      ))}
                    </p>
                  </motion.div>
                );
              })}

              <motion.p
                initial={false}
                animate={{ opacity: done ? 1 : 0 }}
                className="border-t border-white/[0.06] pt-3 text-fg"
              >
                <span className="text-accent">✓</span> {projects.length} products live on{' '}
                <span className="text-accent">{platformCount} platforms</span>
              </motion.p>

              <p className={`text-fg ${elapsed >= PROMPT_AT ? '' : 'invisible'}`}>
                <span className="text-fg-subtle">~/products</span>{' '}
                <span className="text-accent">❯</span> <Cursor />
              </p>
            </div>

            {/* Status bar */}
            <div className="flex items-center justify-between border-t border-white/[0.06] bg-white/[0.02] px-4 py-2 font-mono text-[10px] text-fg-subtle">
              <span className="flex items-center gap-3">
                <span>⎇ main</span>
                <span className={done ? 'text-accent' : ''}>
                  {done ? '✓ CI passing' : '○ CI running'}
                </span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-accent" />
                production
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/** The command with its flags tinted, like a shell with syntax highlighting. */
function Command({ text }: { text: string }) {
  const [cmd, ...rest] = text.split(' ');
  return (
    <>
      <span className="text-fg">{cmd}</span>
      {rest.length > 0 && <span className="text-[#c4b5fd]"> {rest.join(' ')}</span>}
    </>
  );
}

function Cursor() {
  return <span className="ml-0.5 inline-block h-4 w-2 translate-y-[3px] animate-blink bg-accent" />;
}
