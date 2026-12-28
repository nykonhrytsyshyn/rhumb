import type { DataFiles } from "./data-files";

/** Stands in for the app data folder in tests. */
export class MemoryDataFiles implements DataFiles {
  public readonly files = new Map<string, string>();

  public list(folder: string): Promise<readonly string[]> {
    const prefix = folder === "" ? "" : `${folder}/`;

    return Promise.resolve(
      [...this.files.keys()]
        .filter((path) => path.startsWith(prefix))
        .map((path) => path.slice(prefix.length))
        .filter((name) => !name.includes("/")),
    );
  }

  public read(path: string): Promise<string | null> {
    return Promise.resolve(this.files.get(path) ?? null);
  }

  public write(path: string, text: string): Promise<void> {
    this.files.set(path, text);

    return Promise.resolve();
  }

  public remove(path: string): Promise<void> {
    this.files.delete(path);

    return Promise.resolve();
  }
}
