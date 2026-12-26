import type { JSX } from "react";

import { IconDots } from "@tabler/icons-react";

import { useT } from "@shared/i18n";
import { Button } from "@shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@shared/ui/dropdown-menu";

import {
  DiagramLibraryCardMenuItems,
  type DiagramLibraryCardMenuItemsProps,
} from "./diagram-library-card-menu-items";

export interface DiagramLibraryCardMenuProps extends DiagramLibraryCardMenuItemsProps {
  readonly name: string;
}

export function DiagramLibraryCardMenu({
  name,
  ...items
}: DiagramLibraryCardMenuProps): JSX.Element {
  const t = useT();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            size="fill-icon"
            placement="docked"
            divider="left"
            aria-label={t("editor.library.actions", { name })}
          />
        }
      >
        <IconDots />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-64"
        onContextMenu={(event) => {
          event.preventDefault();
          event.stopPropagation();
        }}
      >
        <DiagramLibraryCardMenuItems {...items} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
