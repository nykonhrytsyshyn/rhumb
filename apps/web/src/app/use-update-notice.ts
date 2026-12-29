import { useEffect } from "react";

import { isTauri } from "@tauri-apps/api/core";

import { SITE } from "@shared/config/site";
import { openExternal } from "@shared/lib/open-external";
import { findUpdate } from "@shared/lib/updates";
import { notify } from "@shared/ui/toast";

/**
 * A store updates what it installed, and forbids an app from pointing elsewhere.
 * Store builds set `VITE_DISTRIBUTION`; a download from GitHub leaves it unset.
 */
const FROM_STORE = import.meta.env.VITE_DISTRIBUTION !== undefined;

/** Says once per start that a newer release is out. */
export function useUpdateNotice(): void {
  useEffect(() => {
    if (!isTauri() || FROM_STORE || import.meta.env.DEV) {
      return undefined;
    }

    const controller = new AbortController();

    void findUpdate(SITE.version, controller.signal)
      .then((update) => {
        if (update === null) {
          return;
        }

        notify("info", "common.update.available", {
          params: { version: update.version },
          timeout: 0,
          action: {
            label: "common.update.download",
            run: () => {
              openExternal(update.url);
            },
          },
        });
      })
      .catch(() => undefined);

    return () => {
      controller.abort();
    };
  }, []);
}
