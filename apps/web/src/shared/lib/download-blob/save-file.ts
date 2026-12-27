import { save } from "@tauri-apps/plugin-dialog";
import { writeFile } from "@tauri-apps/plugin-fs";

/** Desktop counterpart of a download: asks where to save, then writes. */
export async function saveFile(blob: Blob, fileName: string): Promise<void> {
  const path = await save({ defaultPath: fileName });

  if (path !== null) {
    await writeFile(path, new Uint8Array(await blob.arrayBuffer()));
  }
}
