import type { ComponentType } from "react";

import { DocsLayout } from "@widgets/docs-layout";

import { DocsLink } from "./docs-link";
import { DocsPre } from "./docs-pre";

export const DOCS_COMPONENTS = {
  a: DocsLink,
  pre: DocsPre,
  table: DocsLayout.Table,
} as unknown as Record<string, ComponentType<never>>;
