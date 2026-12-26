import { type ExportSettings, exceedsRasterLimit } from "@rhumb/export";
import type { Size } from "@rhumb/kernel";
import type { StandardProfile } from "@rhumb/profiles";

export function isExportBlocked(
  profile: StandardProfile | undefined,
  busy: boolean,
  size: Size | null,
  settings: ExportSettings,
): boolean {
  return (
    profile === undefined ||
    busy ||
    (size !== null && exceedsRasterLimit(size, settings))
  );
}
