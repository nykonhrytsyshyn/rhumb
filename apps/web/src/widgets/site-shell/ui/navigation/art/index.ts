import type { ComponentType } from "react";

import type { MenuArtId } from "../../../config/menu-cards";
import { ArtAgents } from "./art-agents";
import { ArtBlocks } from "./art-blocks";
import { ArtDocs } from "./art-docs";
import { ArtEditor } from "./art-editor";
import { ArtOverview } from "./art-overview";
import { ArtStandards } from "./art-standards";

export const MENU_ART: Readonly<Record<MenuArtId, ComponentType>> = {
  editor: ArtEditor,
  overview: ArtOverview,
  docs: ArtDocs,
  standards: ArtStandards,
  blocks: ArtBlocks,
  agents: ArtAgents,
};
