import { type Navigation, navigationStore } from "./store";

/** `null` while the page is still the one the document was loaded with. */
export function getLastNavigation(): Navigation | null {
  return navigationStore.last;
}
