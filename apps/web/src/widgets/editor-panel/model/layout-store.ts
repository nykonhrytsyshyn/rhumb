import { type PanelSize, parsePanelSize } from "./panel-size";

const STORAGE_KEY = "rhumb:panel-size";

export interface LayoutState {
  readonly editing: boolean;
  readonly size: PanelSize;
}

const listeners = new Set<() => void>();
let state: LayoutState | null = null;

function readSaved(): PanelSize {
  try {
    return parsePanelSize(window.localStorage.getItem(STORAGE_KEY) ?? "");
  } catch {
    return parsePanelSize("");
  }
}

function publish(next: LayoutState): void {
  state = next;
  listeners.forEach((listener) => {
    listener();
  });
}

export const layoutStore = {
  subscribe: (listener: () => void): (() => void) => {
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  },

  get: (): LayoutState => (state ??= { editing: false, size: readSaved() }),

  start: (): void => {
    publish({ editing: true, size: layoutStore.get().size });
  },

  change: (size: PanelSize): void => {
    publish({ editing: true, size });
  },

  cancel: (): void => {
    publish({ editing: false, size: readSaved() });
  },

  save: (): void => {
    const { size } = layoutStore.get();

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(size));
    } catch {
      // Storage can be unavailable; the size then lives for this session
    }

    publish({ editing: false, size });
  },
};
