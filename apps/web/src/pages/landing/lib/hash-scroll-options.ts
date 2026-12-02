/**
 * How the router scrolls to a section after a hash link: smoothly, unless the
 * visitor asked for less motion.
 */
export function hashScrollOptions(): ScrollIntoViewOptions {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return { behavior: calm ? "auto" : "smooth", block: "start" };
}
