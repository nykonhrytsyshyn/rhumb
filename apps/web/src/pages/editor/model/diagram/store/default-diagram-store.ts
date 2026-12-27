import { isTauri } from "@tauri-apps/api/core";

import { appDataFiles } from "@shared/lib/data-files";

import type { DiagramStore } from "./diagram-store";
import { FileDiagramStore } from "./file-diagram-store";
import { IndexedDbDiagramStore } from "./indexed-db-diagram-store";

const browserStore = new IndexedDbDiagramStore();

export const defaultDiagramStore: DiagramStore = isTauri()
  ? new FileDiagramStore(appDataFiles, browserStore)
  : browserStore;
