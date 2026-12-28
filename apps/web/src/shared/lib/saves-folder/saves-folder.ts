/** Shows the saved diagrams in the file manager. Desktop app only. */
export async function openSavesFolder(): Promise<void> {
  const [{ appDataDir, join }, { exists, mkdir, BaseDirectory }, opener] =
    await Promise.all([
      import("@tauri-apps/api/path"),
      import("@tauri-apps/plugin-fs"),
      import("@tauri-apps/plugin-opener"),
    ]);
  const options = { baseDir: BaseDirectory.AppData };

  if (!(await exists("diagrams", options))) {
    await mkdir("diagrams", { ...options, recursive: true });
  }

  await opener.revealItemInDir(await join(await appDataDir(), "diagrams"));
}
