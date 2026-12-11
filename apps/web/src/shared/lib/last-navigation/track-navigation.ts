import type { RouterHistory } from "@tanstack/react-router";

import { navigationStore } from "./store";

/** Remembers the latest move between pages; hash changes do not count. */
export function trackNavigation(history: RouterHistory): void {
  let current = history.location.pathname;

  history.subscribe(({ location, action }) => {
    if (location.pathname === current) {
      return;
    }

    navigationStore.last = { from: current, action: action.type };
    current = location.pathname;
  });
}
