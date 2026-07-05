import { useEffect } from "react";

/**
 * Locks body scroll while a modal is open. Also stops Lenis so its RAF
 * loop doesn't fight the lock, then restores everything on close.
 */
export function useScrollLock(active) {
  useEffect(() => {
    if (!active) return;

    const lenis = window.__lenis;
    const scrollY = window.scrollY;
    const { body } = document;

    lenis?.stop();
    const prev = {
      overflow: body.style.overflow,
      paddingRight: body.style.paddingRight,
    };
    // Compensate for the disappearing scrollbar to avoid layout shift.
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    return () => {
      body.style.overflow = prev.overflow;
      body.style.paddingRight = prev.paddingRight;
      lenis?.start();
      window.scrollTo(0, scrollY);
    };
  }, [active]);
}
