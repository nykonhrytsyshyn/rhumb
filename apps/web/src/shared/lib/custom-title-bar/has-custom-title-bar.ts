import { isTauri } from "@tauri-apps/api/core";

/** True in the Windows and Linux app, whose window has no system frame. */
export function hasCustomTitleBar(): boolean {
  return isTauri() && !/Android|iPhone|iPad|Mac/.test(navigator.userAgent);
}
