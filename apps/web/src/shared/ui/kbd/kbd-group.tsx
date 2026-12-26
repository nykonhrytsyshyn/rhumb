import type { ComponentProps, JSX } from "react";

import { cn } from "@shared/lib/cn";

export type KbdGroupProps = ComponentProps<"kbd">;

export function KbdGroup({ className, ...props }: KbdGroupProps): JSX.Element {
  return (
    <kbd
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  );
}
