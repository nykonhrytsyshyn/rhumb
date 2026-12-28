import type { ComponentProps, JSX } from "react";

import { Command as CommandPrimitive } from "cmdk";

import { cn } from "@shared/lib/cn";

export type CommandEmptyProps = ComponentProps<typeof CommandPrimitive.Empty>;

export function CommandEmpty({
  className,
  ...props
}: CommandEmptyProps): JSX.Element {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn(
        "py-6 text-center text-sm text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}
