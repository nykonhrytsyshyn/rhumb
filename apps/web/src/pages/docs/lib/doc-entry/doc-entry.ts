import type { ComponentType } from "react";

import type { TocHeading } from "*.md";

export interface DocEntry {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly group: string;
  readonly order: number;
  readonly translated: boolean;
  readonly toc: readonly TocHeading[];
  readonly Content: ComponentType<{
    components?: Record<string, ComponentType<never>>;
  }>;
}

export interface DocGroup {
  readonly title: string;
  readonly entries: readonly DocEntry[];
}
