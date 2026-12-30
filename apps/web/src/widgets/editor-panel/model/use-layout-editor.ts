import { useSyncExternalStore } from "react";

import { type LayoutState, layoutStore } from "./layout-store";

export function useLayoutEditor(): LayoutState {
  return useSyncExternalStore(layoutStore.subscribe, layoutStore.get);
}
