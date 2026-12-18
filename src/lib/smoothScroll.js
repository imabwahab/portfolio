import Lenis from "lenis";

let lenis = null;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Leave room for the fixed mobile bar; desktop has none.
const offset = () => (window.innerWidth < 1024 ? -64 : -48);

/** Starts Lenis smooth scrolling (skipped for reduced-motion users). Returns a cleanup. */
export function startSmoothScroll() {
  if (prefersReducedMotion()) return () => {};

  lenis = new Lenis({ lerp: 0.1 });
  let frame = 0;
  const raf = (time) => {
    lenis?.raf(time);
    frame = requestAnimationFrame(raf);
  };
  frame = requestAnimationFrame(raf);

  return () => {
    cancelAnimationFrame(frame);
    lenis?.destroy();
    lenis = null;
  };
}

/** Scroll to a section id ("top" for the page start). */
export function scrollToId(id) {
  const el = id === "top" ? null : document.getElementById(id);
  const top = el ? el.getBoundingClientRect().top + window.scrollY + offset() : 0;

  if (lenis) lenis.scrollTo(top, { duration: 1.2 });
  else window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

/** Freeze page scrolling while an overlay is open. */
export function lockScroll(locked) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}
