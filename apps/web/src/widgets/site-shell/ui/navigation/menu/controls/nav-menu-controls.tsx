import type { JSX } from "react";

import { IconCommand } from "@tabler/icons-react";

import { LanguageSwitcher } from "@features/i18n";
import { ThemeToggler } from "@features/theme";

import { useT } from "@shared/i18n";
import { paletteStore } from "@shared/lib/command-palette";
import { Button } from "@shared/ui/button";

import { NavMenuControl } from "./nav-menu-control";

export interface NavMenuControlsProps {
  readonly onSearch: () => void;
}

export function NavMenuControls({
  onSearch,
}: NavMenuControlsProps): JSX.Element {
  const t = useT();

  return (
    <div className="grid border-t sm:grid-cols-2">
      <NavMenuControl label={t("site.menu.language")}>
        <LanguageSwitcher />
      </NavMenuControl>

      <NavMenuControl
        label={t("site.menu.theme")}
        className="border-t sm:border-t-0 sm:border-l"
      >
        <ThemeToggler />
      </NavMenuControl>

      <NavMenuControl
        label={t("common.palette.title")}
        className="border-t sm:col-span-2"
      >
        <Button
          variant="outline"
          size="icon-sm"
          aria-label={t("common.palette.title")}
          onClick={() => {
            onSearch();
            paletteStore.setOpen(true);
          }}
        >
          <IconCommand />
        </Button>
      </NavMenuControl>
    </div>
  );
}
