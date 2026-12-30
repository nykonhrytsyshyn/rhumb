import { type RefObject, createContext } from "react";

import type { SheetSnap } from "@shared/lib/use-sheet-gestures";

export interface EditorPanelContextValue {
  readonly open: boolean;
  readonly snap: SheetSnap;
  readonly onSnapChange: (snap: SheetSnap) => void;
  readonly panelRef: RefObject<HTMLElement | null>;
  readonly halfPercent: number;
  readonly activeTab: string;
  readonly setActiveTab: (tab: string) => void;
}

export const EditorPanelContext = createContext<EditorPanelContextValue | null>(
  null,
);
