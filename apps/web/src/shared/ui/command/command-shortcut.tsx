import type { ComponentProps, JSX } from "react";

import { cn } from "@shared/lib/cn";

export type CommandShortcutProps = ComponentProps<"span">;

export function CommandShortcut({
  className,
  ...props
}: CommandShortcutProps): JSX.Element {
  return (
    <span
      data-slot="command-shortcut"
      className={cn("ml-auto text-xs text-muted-foreground", className)}
      {...props}
    />
  );
}
