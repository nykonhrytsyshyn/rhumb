import type { JSX } from "react";

import { Link } from "@tanstack/react-router";

import { useT } from "@shared/i18n";
import { cn } from "@shared/lib/cn";

import { useLocalizedPath } from "../../model/use-localized-path";

export interface NavCornerLogoProps {
  readonly visible: boolean;
  readonly introPlaying?: boolean | undefined;
  readonly className?: string | undefined;
}

export function NavCornerLogo({
  visible,
  introPlaying = false,
  className,
}: NavCornerLogoProps): JSX.Element {
  const t = useT();
  const localize = useLocalizedPath();

  return (
    <Link
      to={localize("/about/")}
      aria-label={t("site.nav.home")}
      tabIndex={visible ? 0 : -1}
      className={cn(
        "fixed left-3 z-90 flex h-14 items-center pr-5 pl-3 max-sm:bottom-3 sm:top-4 sm:left-4",
        !visible && "pointer-events-none",
        className,
      )}
      style={{ marginTop: "env(safe-area-inset-top)" }}
    >
      <span
        id="corner-logo"
        className={cn("block h-9 shrink-0", introPlaying && "intro-logo")}
      >
        <span
          className={cn(
            "block h-full transition-all duration-500 ease-out",
            visible ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0",
          )}
        >
          <img
            src="/assets/logo/logo-text-light.webp"
            width={1881}
            height={346}
            alt={t("common.app.name")}
            className="h-full w-auto dark:hidden"
          />
          <img
            src="/assets/logo/logo-text-dark.webp"
            width={1881}
            height={346}
            alt={t("common.app.name")}
            className="hidden h-full w-auto dark:block"
          />
        </span>
      </span>
    </Link>
  );
}
