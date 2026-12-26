import { useSyncExternalStore } from "react";

import { type ProfileCatalog, profileCatalog } from "../catalog";
import type { ProfileSnapshot } from "../catalog";

export function useProfileGroups(
  catalog: ProfileCatalog = profileCatalog,
): ProfileSnapshot {
  return useSyncExternalStore(catalog.subscribe, catalog.getSnapshot);
}
