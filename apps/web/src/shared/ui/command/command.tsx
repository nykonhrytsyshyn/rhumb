import type { ComponentProps, JSX } from "react";

import { Command as CommandPrimitive } from "cmdk";

import { cn } from "@shared/lib/cn";

export type CommandProps = ComponentProps<typeof CommandPrimitive>;

export function Command({ className, ...props }: CommandProps): JSX.Element {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn(
        "flex w-full min-w-0 flex-col overflow-hidden bg-popover text-popover-foreground",
        className,
      )}
      {...props}
    />
  );
}
