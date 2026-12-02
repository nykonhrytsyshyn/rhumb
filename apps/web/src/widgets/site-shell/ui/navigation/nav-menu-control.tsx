import type { JSX, ReactNode } from "react";

import { cn } from "@shared/lib/cn";

export interface NavMenuControlProps {
  readonly label: string;
  readonly children: ReactNode;
  readonly className?: string;
}

export function NavMenuControl({
  label,
  children,
  className,
}: NavMenuControlProps): JSX.Element {
  return (
    <div
      className={cn("flex items-center justify-between gap-4 p-5", className)}
    >
      <span className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
        {label}
      </span>

      {children}
    </div>
  );
}
