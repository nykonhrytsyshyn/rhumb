import type { ComponentType } from "react";

import { DocsLink } from "./docs-link";
import { DocsPre } from "./docs-pre";
import { DocsTable } from "./docs-table";

export const DOCS_COMPONENTS = {
  a: DocsLink,
  pre: DocsPre,
  table: DocsTable,
} as unknown as Record<string, ComponentType<never>>;
