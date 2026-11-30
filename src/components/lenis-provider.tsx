'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ReactLenis, useLenis } from 'lenis/react';
import { useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

/**
 * Smooth scrolling via Lenis (SPEC §2.2). Mounted at the root so the whole page
 * inherits it. When the user prefers reduced motion, Lenis is skipped entirely and
 * native scrolling is used — motion must never fight accessibility settings.
 */
export function LenisProvider({ children }: { children: ReactNode }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        smoothWheel: true,
      }}
    >
      <ScrollReset />
      {children}
    </ReactLenis>
  );
}

/**
 * Lenis keeps its own scroll position, so on a client-side route change (e.g. a project
 * card → its detail page) it would hold the previous page's offset instead of letting
 * Next.js scroll to the top. Reset it on every pathname change: jump to the URL's
 * #section when there is one (nav links like /#work), otherwise to the top.
 */
function ScrollReset() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const frame = requestAnimationFrame(() => {
      lenis.resize();
      const target = window.location.hash ? document.querySelector(window.location.hash) : null;
      lenis.scrollTo(target instanceof HTMLElement ? target : 0, { immediate: true, force: true });
    });
    return () => cancelAnimationFrame(frame);
    // Only route changes should reset the scroll, not Lenis re-initialising.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
}
