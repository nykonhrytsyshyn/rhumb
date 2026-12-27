import { Fragment, type JSX } from "react";

import {
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
} from "@shared/ui/dropdown-menu";
import { ShortcutKeys } from "@shared/ui/shortcut-keys";

import type { TitleBarMenu } from "./title-bar";

export interface TitleBarItemsProps {
  readonly items: TitleBarMenu["items"];
}

export function TitleBarItems({ items }: TitleBarItemsProps): JSX.Element {
  return (
    <>
      {items.map(({ label, icon: Icon, shortcut, separated, run }) => (
        <Fragment key={label}>
          {separated === true && <DropdownMenuSeparator />}

          <DropdownMenuItem onClick={run}>
            <Icon /> {label}
            {shortcut !== undefined && (
              <DropdownMenuShortcut>
                <ShortcutKeys shortcut={shortcut} />
              </DropdownMenuShortcut>
            )}
          </DropdownMenuItem>
        </Fragment>
      ))}
    </>
  );
}
