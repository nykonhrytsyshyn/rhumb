import type { DataFiles } from "@shared/lib/data-files";

import type { DiagramStore } from "./diagram-store";
import { isSavedDiagram } from "./is-saved-diagram";
import type { SavedDiagram } from "./is-saved-diagram";

const FOLDER = "diagrams";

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

  public constructor(files: DataFiles) {
    this.files = files;
  }

  public async list(): Promise<readonly SavedDiagram[]> {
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
    await this.files.write(
      pathOf(diagram.id),
      `${JSON.stringify(diagram, null, 2)}\n`,
    );
  }

  public async remove(id: string): Promise<void> {
    await this.files.remove(pathOf(id));
  }
}
