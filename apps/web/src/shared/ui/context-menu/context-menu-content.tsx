import type { JSX } from "react";

import { cn } from "@shared/lib/cn";
import {
  DropdownMenuContent,
  type DropdownMenuContentProps,
} from "@shared/ui/dropdown-menu";

export type ContextMenuContentProps = DropdownMenuContentProps;

/**
 * Base UI builds context menus from the same parts as dropdown menus, so the
 * popup and its items are shared. The root anchors it to the pointer.
 */
export function ContextMenuContent({
  className,
  sideOffset = 0,
  ...props
}: ContextMenuContentProps): JSX.Element {
  return (
    <DropdownMenuContent
      data-slot="context-menu-content"
      sideOffset={sideOffset}
      className={cn("w-64", className)}
      {...props}
    />
  );
}
