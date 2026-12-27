import type { DataFiles } from "@shared/lib/data-files";

import type { DiagramStore } from "./diagram-store";
import { isSavedDiagram } from "./is-saved-diagram";
import type { SavedDiagram } from "./is-saved-diagram";

const FOLDER = "diagrams";
const MIGRATED = "diagrams-migrated";

function pathOf(id: string): string {
  if (!/^[\w-]+$/.test(id)) {
    throw new Error(`"${id}" cannot name a file`);
  }

  return `${FOLDER}/${id}.json`;
}

function parse(text: string | null): unknown {
  try {
    return text === null ? null : JSON.parse(text);
  } catch {
    return null;
  }
}

/** One JSON file per saved diagram, for the desktop and mobile app. */
export class FileDiagramStore implements DiagramStore {
  private readonly files: DataFiles;
  private readonly previous: DiagramStore | undefined;
  private migration: Promise<void> | undefined;

  /** `previous` is where diagrams were kept before; they are copied once. */
  public constructor(files: DataFiles, previous?: DiagramStore) {
    this.files = files;
    this.previous = previous;
  }

  public async list(): Promise<readonly SavedDiagram[]> {
    await this.migrate();

    const names = await this.files.list(FOLDER);
    const records = await Promise.all(
      names
        .filter((name) => name.endsWith(".json"))
        .map(async (name) => parse(await this.files.read(`${FOLDER}/${name}`))),
    );

    return records
      .filter(isSavedDiagram)
      .sort((a, b) => b.updatedAt - a.updatedAt);
  }

  public async put(diagram: SavedDiagram): Promise<void> {
    await this.migrate();
    await this.write(diagram);
  }

  public async remove(id: string): Promise<void> {
    await this.migrate();
    await this.files.remove(pathOf(id));
  }

  private write(diagram: SavedDiagram): Promise<void> {
    return this.files.write(
      pathOf(diagram.id),
      `${JSON.stringify(diagram, null, 2)}\n`,
    );
  }

  private migrate(): Promise<void> {
    this.migration ??= this.copyPrevious().catch((error: unknown) => {
      this.migration = undefined;
      throw error;
    });

    return this.migration;
  }

  private async copyPrevious(): Promise<void> {
    if (
      this.previous === undefined ||
      (await this.files.read(MIGRATED)) !== null
    ) {
      return;
    }

    for (const diagram of await this.previous.list()) {
      if ((await this.files.read(pathOf(diagram.id))) === null) {
        await this.write(diagram);
      }
    }

    await this.files.write(MIGRATED, "");
  }
}
