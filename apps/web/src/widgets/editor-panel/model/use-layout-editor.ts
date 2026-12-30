import { useState } from "react";

import { usePersistedState } from "@shared/lib/use-persisted-state";

import { type PanelSize, parsePanelSize } from "./panel-size";

const STORAGE_KEY = "rhumb:panel-size";

export interface LayoutEditor {
  readonly editing: boolean;
  readonly size: PanelSize;
  readonly start: () => void;
  readonly change: (size: PanelSize) => void;
  readonly cancel: () => void;
  readonly save: () => void;
}

export function useLayoutEditor(): LayoutEditor {
  const [stored, store] = usePersistedState(STORAGE_KEY, "");
  const [draft, setDraft] = useState<PanelSize | null>(null);
  const saved = parsePanelSize(stored);

  return {
    editing: draft !== null,
    size: draft ?? saved,
    start: () => {
      setDraft(saved);
    },
    change: setDraft,
    cancel: () => {
      setDraft(null);
    },
    save: () => {
      if (draft !== null) {
        store(JSON.stringify(draft));
      }

      setDraft(null);
    },
  };
}
