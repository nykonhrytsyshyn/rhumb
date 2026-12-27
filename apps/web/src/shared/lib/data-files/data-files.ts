/** Text files in the data folder of the desktop and mobile app. */
export interface DataFiles {
  /** Names of the files in a folder; a missing folder has none. */
  list(folder: string): Promise<readonly string[]>;
  /** `null` when there is no such file. */
  read(path: string): Promise<string | null>;
  write(path: string, text: string): Promise<void>;
  remove(path: string): Promise<void>;
}
