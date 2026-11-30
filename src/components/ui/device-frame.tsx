import Image from 'next/image';
import { ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

type DeviceFrameProps = {
  variant: 'browser' | 'tablet' | 'phone';
  /** Host shown in the browser URL bar, e.g. "eduwo.ch". */
  host?: string;
  /** Screenshot path under /public. When set, the real image renders in the frame. */
  src?: string;
  /** Accessible description / alt text for the preview. */
  label: string;
  /** next/image `sizes` override, for frames rendered wider than on the cards. */
  sizes?: string;
  /** Thin bezel and small corners, for tablet/phone frames shrunk onto a card. */
  small?: boolean;
  className?: string;
};

/*
 * Device mockups (SPEC §5.2). Renders a real screenshot via next/image when `src` is
 * provided; otherwise falls back to a clearly-labeled placeholder at the correct aspect
 * ratio — never a broken <img>.
 */

export function DeviceFrame({
  variant,
  host,
  src,
  label,
  sizes,
  small = false,
  className,
}: DeviceFrameProps) {
  if (variant === 'tablet') {
    return (
      <div
        role={src ? undefined : 'img'}
        aria-label={src ? undefined : label}
        className={cn(
          'relative mx-auto aspect-[41/59] w-full max-w-[360px] border border-border-strong',
          'bg-bg-elevated shadow-2xl shadow-black/40',
          small ? 'rounded-[0.9rem] p-1.5' : 'rounded-[1.75rem] p-2.5',
          className,
        )}
      >
        <div
          className={cn(
            'relative h-full w-full overflow-hidden bg-surface',
            small ? 'rounded-[0.55rem]' : 'rounded-[1.25rem]',
          )}
        >
          {src ? (
            <Image
              src={src}
              alt={label}
              fill
              sizes={sizes ?? '(max-width: 768px) 60vw, 360px'}
              className="object-cover object-top"
            />
          ) : (
            <PlaceholderBody host={host} />
          )}
        </div>
      </div>
    );
  }

  if (variant === 'phone') {
    return (
      <div
        role={src ? undefined : 'img'}
        aria-label={src ? undefined : label}
        className={cn(
          'relative mx-auto aspect-[9/19] w-full max-w-[220px] border border-border-strong',
          'bg-bg-elevated shadow-2xl shadow-black/40',
          small ? 'rounded-[0.9rem] p-1' : 'rounded-[2rem] p-2',
          className,
        )}
      >
        <div
          className={cn(
            'relative h-full w-full overflow-hidden bg-surface',
            small ? 'rounded-[0.65rem]' : 'rounded-[1.5rem]',
          )}
        >
          {/* Notch */}
          <div
            className={cn(
              'absolute left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/60',
              small ? 'top-1 h-1 w-[35%]' : 'top-2 h-1.5 w-16',
            )}
          />
          {src ? (
            <Image
              src={src}
              alt={label}
              fill
              sizes={sizes ?? '(max-width: 768px) 40vw, 220px'}
              className="object-cover object-top"
            />
          ) : (
            <PlaceholderBody host={host} />
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      role={src ? undefined : 'img'}
      aria-label={src ? undefined : label}
      className={cn(
        'w-full overflow-hidden rounded-xl border border-border bg-bg-elevated shadow-2xl shadow-black/40',
        className,
      )}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-border bg-surface px-3.5 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </span>
        <span className="ml-2 flex-1 truncate rounded-md bg-bg px-3 py-1 text-center font-mono text-[0.7rem] text-fg-subtle">
          {host ?? 'preview'}
        </span>
      </div>
      <div className="relative aspect-[16/10] w-full bg-surface">
        {src ? (
          <Image
            src={src}
            alt={label}
            fill
            sizes={sizes ?? '(max-width: 1024px) 100vw, 600px'}
            className="object-cover object-top"
          />
        ) : (
          <PlaceholderBody host={host} />
        )}
      </div>
    </div>
  );
}

/** Subtle gradient + icon placeholder (used when no screenshot is available). */
function PlaceholderBody({ host }: { host?: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(ellipse_at_top,_rgba(45,212,191,0.10),_transparent_60%)]">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <ImageIcon className="relative size-6 text-fg-subtle" aria-hidden="true" strokeWidth={1.5} />
      {host ? <span className="relative font-mono text-xs text-fg-subtle">{host}</span> : null}
    </div>
  );
}
