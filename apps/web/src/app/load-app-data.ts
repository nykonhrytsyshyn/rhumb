import { loadStandards } from "@pages/editor";

import { isLanguage } from "@shared/i18n";
import { LANGUAGE_STORAGE_KEY, languageStore } from "@shared/i18n/runtime";
import { appDataFiles } from "@shared/lib/data-files";
import { getErrorMessage } from "@shared/lib/get-error-message";
import { notify } from "@shared/ui/toast";

/** Written by the Windows installer, see apps/native/src-tauri/windows. */
const INSTALLER_LANGUAGE = "installer-language";

async function followInstaller(): Promise<void> {
  if (window.localStorage.getItem(LANGUAGE_STORAGE_KEY) !== null) {
    return;
  }

  const chosen = (await appDataFiles.read(INSTALLER_LANGUAGE))?.trim();

  if (chosen !== undefined && isLanguage(chosen)) {
    languageStore.set(chosen);
  }
}

/** What the app reads from its files before the first screen is drawn. */
export async function loadAppData(): Promise<void> {
  try {
    await followInstaller();
    await loadStandards();
  } catch (error) {
    notify("error", "common.toast.loadFailed", {
      description: getErrorMessage(error),
    });
  }
}
