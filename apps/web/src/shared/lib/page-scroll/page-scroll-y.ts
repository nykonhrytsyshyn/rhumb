/**
 * Scroll position of the page: in the desktop app `body` scrolls, not the
 * window.
 */
export function pageScrollY(): number {
  return window.scrollY || document.body.scrollTop;
}
