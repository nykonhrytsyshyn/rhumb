import type { ComponentProps, JSX } from "react";

import { IconSearch } from "@tabler/icons-react";
import { Command as CommandPrimitive } from "cmdk";

import { cn } from "@shared/lib/cn";

export type CommandInputProps = ComponentProps<typeof CommandPrimitive.Input>;

export function CommandInput({
  className,
  ...props
}: CommandInputProps): JSX.Element {
  return (
    <div
      data-slot="command-input-wrapper"
      className="flex items-center gap-2.5 border-b px-3"
    >
      <IconSearch className="size-4 shrink-0 text-muted-foreground" />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          "h-12 w-full bg-transparent text-base outline-hidden placeholder:text-muted-foreground md:text-sm",
          className,
        )}
        {...props}
      />
    </div>
  );
}
