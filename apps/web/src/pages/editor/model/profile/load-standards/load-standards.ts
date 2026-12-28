import { appDataFiles } from "@shared/lib/data-files";
import { userStorage } from "@shared/lib/user-storage";

import { profileCatalog } from "../catalog";

/** In the app, custom standards live in a file next to the diagrams. */
export async function loadStandards(): Promise<void> {
  await userStorage.useFile(appDataFiles, "standards.json");

  profileCatalog.reload();
}
