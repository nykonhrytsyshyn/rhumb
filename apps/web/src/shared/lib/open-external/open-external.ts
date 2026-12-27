import { isTauri } from "@tauri-apps/api/core";

/** Opens an address outside the app: a new tab, or the system browser. */
export function openExternal(url: string): void {
  if (isTauri()) {
    void import("@tauri-apps/plugin-opener").then(({ openUrl }) =>
      openUrl(url),
    );
    return;
  }

  window.open(url, "_blank", "noopener,noreferrer");
}
