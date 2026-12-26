import type { ComponentProps, JSX } from "react";

import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";

export type ContextMenuProps = ComponentProps<typeof ContextMenuPrimitive.Root>;

export function ContextMenu({ ...props }: ContextMenuProps): JSX.Element {
  return <ContextMenuPrimitive.Root {...props} />;
}
