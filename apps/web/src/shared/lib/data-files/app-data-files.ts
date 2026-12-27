import type { DataFiles } from "./data-files";

async function plugin() {
  const fs = await import("@tauri-apps/plugin-fs");

  return { fs, baseDir: fs.BaseDirectory.AppData };
}

function parentOf(path: string): string {
  return path.split("/").slice(0, -1).join("/");
}

/** Files in the app data folder, which the uninstaller can delete. */
export const appDataFiles: DataFiles = {
  async list(folder) {
    const { fs, baseDir } = await plugin();

    if (!(await fs.exists(folder, { baseDir }))) {
      return [];
    }

    const entries = await fs.readDir(folder, { baseDir });

    return entries.filter((entry) => entry.isFile).map((entry) => entry.name);
  },

  async read(path) {
    const { fs, baseDir } = await plugin();

    return (await fs.exists(path, { baseDir }))
      ? fs.readTextFile(path, { baseDir })
      : null;
  },

  async write(path, text) {
    const { fs, baseDir } = await plugin();
    const temporary = `${path}.${crypto.randomUUID()}.tmp`;

    await fs.mkdir(parentOf(path), { baseDir, recursive: true });
    await fs.writeTextFile(temporary, text, { baseDir });
    await fs.rename(temporary, path, {
      oldPathBaseDir: baseDir,
      newPathBaseDir: baseDir,
    });
  },

  async remove(path) {
    const { fs, baseDir } = await plugin();

    if (await fs.exists(path, { baseDir })) {
      await fs.remove(path, { baseDir });
    }
  },
};
