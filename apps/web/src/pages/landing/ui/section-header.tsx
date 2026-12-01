import type { JSX } from "react";

import { type LandingSectionId, sectionNumber } from "../config/sections";

export interface SectionHeaderProps {
  readonly id: LandingSectionId;
  readonly label: string;
  readonly meta: string;
}

export function SectionHeader({
  id,
  label,
  meta,
}: SectionHeaderProps): JSX.Element {
  return (
    <div className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b bg-background/80 px-6 py-3 font-mono text-[11px] tracking-[0.14em] uppercase backdrop-blur-md md:px-10">
      <span>
        <span className="text-muted-foreground">{sectionNumber(id)} / </span>
        {label}
      </span>
      <span className="hidden text-right text-muted-foreground sm:block">
        {meta}
      </span>
    </div>
  );
}
