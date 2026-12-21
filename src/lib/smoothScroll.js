/*
 * Scrolling helpers. The page uses the browser's native scrolling (instant
 * response to wheel, trackpad and touch); only link jumps animate.
 */

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Leave room for the fixed mobile bar; desktop has none.
const offset = () => (window.innerWidth < 1024 ? -64 : -48);

/** Scroll to a section id ("top" for the page start). */
export function scrollToId(id) {
  const el = id === "top" ? null : document.getElementById(id);
  // An element's own scroll-margin-top (sections, project cards) wins over the default offset.
  const margin = el ? parseFloat(getComputedStyle(el).scrollMarginTop) || 0 : 0;
  const top = el ? el.getBoundingClientRect().top + window.scrollY + (margin ? -margin : offset()) : 0;
  window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

/** Freeze page scrolling while an overlay is open. */
export function lockScroll(locked) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
}
