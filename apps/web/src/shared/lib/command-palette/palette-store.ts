import type { PaletteContribution } from "./types";

let open = false;
let contributions: ReadonlyMap<string, PaletteContribution> = new Map();
const listeners = new Set<() => void>();

function publish(): void {
  listeners.forEach((listener) => {
    listener();
  });
}

/** Outside React, so that the title bar of the desktop app can open it too. */
export const paletteStore = {
  subscribe: (listener: () => void): (() => void) => {
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  },

  isOpen: (): boolean => open,

  setOpen: (next: boolean): void => {
    open = next;
    publish();
  },

  getContributions: (): ReadonlyMap<string, PaletteContribution> =>
    contributions,

  contribute: (id: string, contribution: PaletteContribution): void => {
    contributions = new Map(contributions).set(id, contribution);
    publish();
  },

  withdraw: (id: string): void => {
    const next = new Map(contributions);
    next.delete(id);
    contributions = next;
    publish();
  },
};
