declare module "*.md" {
  import type { ComponentType } from "react";

  export interface FlatHeading {
    id: string;
    text: string;
    level: number;
  }

  export interface TocHeading extends FlatHeading {
    children: TocHeading[];
  }

  export const tableOfContents: TocHeading[];
  export const metadata: Record<string, unknown>;

  const MDXComponent: ComponentType<{
    components?: Record<string, ComponentType<never>>;
  }>;
  export default MDXComponent;
}
