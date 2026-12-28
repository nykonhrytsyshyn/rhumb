import type { ComponentProps, JSX } from "react";

import { Command as CommandPrimitive } from "cmdk";

import { cn } from "@shared/lib/cn";

export type CommandItemProps = ComponentProps<typeof CommandPrimitive.Item>;

export function CommandItem({
  className,
  ...props
}: CommandItemProps): JSX.Element {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "relative flex cursor-pointer items-center gap-2.5 px-3 py-2.5 text-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}
