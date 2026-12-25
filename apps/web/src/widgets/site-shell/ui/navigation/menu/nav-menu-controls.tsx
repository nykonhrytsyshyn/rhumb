import type { JSX } from "react";

import { LanguageSwitcher } from "@features/i18n";
import { ThemeToggler } from "@features/theme";

import { useT } from "@shared/i18n";

import { NavMenuControl } from "./nav-menu-control";

export function NavMenuControls(): JSX.Element {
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
    </div>
  );
}
