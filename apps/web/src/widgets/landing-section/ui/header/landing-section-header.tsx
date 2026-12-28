import type { JSX } from "react";

export interface LandingSectionHeaderProps {
  /** The number printed before the name, e.g. `02`. */
  readonly number: string;
  readonly label: string;
  readonly meta: string;
}

export function LandingSectionHeader({
  number,
  label,
  meta,
}: LandingSectionHeaderProps): JSX.Element {
  return (
    <div className="sticky top-(--top-inset) z-sticky flex items-center justify-between gap-4 border-b bg-background/80 px-6 py-3 text-[11px] tracking-[0.14em] uppercase backdrop-blur-md md:px-10">
      <span>
        <span className="text-muted-foreground">{number} / </span>
        {label}
      </span>
      <span className="hidden text-right text-muted-foreground sm:block">
        {meta}
      </span>
    </div>
  );
}
