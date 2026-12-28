import type { DataFiles } from "@shared/lib/data-files";

export type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

/**
 * Keeps what a person has made and would miss. It is localStorage in a browser;
 * the app calls `useFile` to keep the same keys in a file instead.
 */
export class UserStorage implements StorageLike {
  private values: Map<string, string> | undefined;
  private files: DataFiles | undefined;
  private path = "";
  private pending: Promise<void> = Promise.resolve();
  private readonly fallback: () => StorageLike;
  private readonly onFailure: (error: unknown) => void;

  public constructor(
    fallback: () => StorageLike,
    onFailure: (error: unknown) => void,
  ) {
    this.fallback = fallback;
    this.onFailure = onFailure;
  }

  /** Takes the values from a file, and writes every change back to it. */
  public async useFile(files: DataFiles, path: string): Promise<void> {
    await this.pending;

    const text = await files.read(path);
    const entries = Object.entries(
      text === null ? {} : (JSON.parse(text) as Record<string, unknown>),
    );

    this.values = new Map(
      entries.filter(
        (entry): entry is [string, string] => typeof entry[1] === "string",
      ),
    );
    this.files = files;
    this.path = path;
  }

  public getItem(key: string): string | null {
    return this.values === undefined
      ? this.fallback().getItem(key)
      : (this.values.get(key) ?? null);
  }

  public setItem(key: string, value: string): void {
    if (this.values === undefined) {
      this.fallback().setItem(key, value);
      return;
    }

    this.values.set(key, value);
    this.flush();
  }

  public removeItem(key: string): void {
    if (this.values === undefined) {
      this.fallback().removeItem(key);
      return;
    }

    if (this.values.delete(key)) {
      this.flush();
    }
  }

  private flush(): void {
    const text = JSON.stringify(Object.fromEntries(this.values ?? []), null, 2);

    this.pending = this.pending
      .then(() => this.files?.write(this.path, `${text}\n`))
      .catch(this.onFailure);
  }
}
