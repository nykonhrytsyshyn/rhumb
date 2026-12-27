import { appDataFiles } from "@shared/lib/data-files";
import { userStorage } from "@shared/lib/user-storage";

import {
  CUSTOM_PROFILES_KEY,
  LEGACY_CUSTOM_PROFILE_KEY,
} from "../../../config/storage-keys";
import { profileCatalog } from "../catalog";

/** In the app, custom standards live in a file next to the diagrams. */
export async function loadStandards(): Promise<void> {
  await userStorage.useFile(appDataFiles, "standards.json", [
    CUSTOM_PROFILES_KEY,
    LEGACY_CUSTOM_PROFILE_KEY,
  ]);

  profileCatalog.reload();
}
