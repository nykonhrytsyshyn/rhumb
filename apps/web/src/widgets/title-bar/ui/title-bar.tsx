import { type ComponentType, type JSX, useState } from "react";

import type { Shortcut } from "@shared/config/shortcuts";
import { type TranslationKey, useT } from "@shared/i18n";
import { cn } from "@shared/lib/cn";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@shared/ui/dropdown-menu";

import { useAutoHide } from "../model/use-auto-hide";
import { useWindowBorder } from "../model/use-window-border";
import { TitleBarItems } from "./title-bar-items";
import { WindowControls } from "./window-controls";

export interface TitleBarMenu {
  readonly label: TranslationKey;
  readonly items: readonly {
    readonly label: TranslationKey;
    readonly icon: ComponentType;
    readonly shortcut?: Shortcut;
    readonly separated?: boolean;
    readonly run: () => void;
  }[];
}

export interface TitleBarProps {
  readonly menus: readonly TitleBarMenu[];
}

export function TitleBar({ menus }: TitleBarProps): JSX.Element {
  const t = useT();
  useWindowBorder();
  const { fullscreen, near } = useAutoHide();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const hidden = fullscreen && !near && openMenu === null;
  const drag = fullscreen ? {} : { "data-tauri-drag-region": true };

  return (
    <header
      {...drag}
      className={cn(
        "fixed inset-x-0 top-0 z-popup flex h-8 items-center border-b bg-background/80 backdrop-blur-md transition-transform duration-200 select-none motion-reduce:transition-none",
        hidden && "-translate-y-full",
      )}
    >
      {/* App icon */}
      <div className="pointer-events-none flex h-full items-center justify-center border-r px-3">
        <img
          src="/assets/logo/text-dark.webp"
          alt="Logo"
          className="hidden h-3 dark:block"
        />
        <img
          src="/assets/logo/text-light.webp"
          alt="Logo"
          className="h-3 dark:hidden"
        />
      </div>

      {/* Menu items */}
      {menus.map((menu) => (
        <DropdownMenu
          key={menu.label}
          onOpenChange={(open) => {
            setOpenMenu((current) => {
              if (open) {
                return menu.label;
              }

              return current === menu.label ? null : current;
            });
          }}
        >
          <DropdownMenuTrigger className="h-full border-r px-4 text-xs text-muted-foreground hover:bg-muted hover:text-foreground data-popup-open:bg-muted data-popup-open:text-foreground dark:hover:bg-muted/50">
            {t(menu.label)}
          </DropdownMenuTrigger>

          <DropdownMenuContent className="w-64">
            <TitleBarItems items={menu.items} />
          </DropdownMenuContent>
        </DropdownMenu>
      ))}

      {/* Empty space that drags the window and maximizes on double click */}
      <div {...drag} className="h-full flex-1" />

      {/* Window controls */}
      <WindowControls fullscreen={fullscreen} />
    </header>
  );
}
