import type { ComponentProps, JSX } from "react";

import { Command as CommandPrimitive } from "cmdk";

import { cn } from "@shared/lib/cn";

export type CommandListProps = ComponentProps<typeof CommandPrimitive.List>;

export function CommandList({
  className,
  ...props
}: CommandListProps): JSX.Element {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        "max-h-[min(24rem,50dvh)] scroll-py-1 overflow-x-hidden overflow-y-auto overscroll-contain outline-none",
        className,
      )}
      {...props}
    />
  );
}
