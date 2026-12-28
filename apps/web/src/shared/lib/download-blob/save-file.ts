import { save } from "@tauri-apps/plugin-dialog";
import { writeFile } from "@tauri-apps/plugin-fs";

import { androidBridge } from "@shared/lib/android-bridge";
import { getErrorMessage } from "@shared/lib/get-error-message";
import { notify } from "@shared/ui/toast";

/** Desktop counterpart of a download: asks where to save, then writes. */
export async function saveFile(blob: Blob, fileName: string): Promise<void> {
  try {
    const path = await save({ defaultPath: fileName });

    if (path === null) {
      return;
    }

    await writeFile(path, new Uint8Array(await blob.arrayBuffer()));

    notify("success", "common.toast.fileSaved", {
      description: fileName,
      ...(androidBridge() === undefined
        ? {
            action: {
              label: "common.toast.showInFolder" as const,
              run: () => {
                void import("@tauri-apps/plugin-opener").then((opener) =>
                  opener.revealItemInDir(path),
                );
              },
            },
          }
        : {}),
    });
  } catch (error) {
    notify("error", "common.toast.fileFailed", {
      description: getErrorMessage(error),
    });
  }
}
