import type { JSX } from "react";

import { Link } from "@tanstack/react-router";

import { useLocalizedPath, useT } from "@shared/i18n";
import { cn } from "@shared/lib/cn";
import { ThemedImage } from "@shared/ui/themed-image";

export interface NavCornerLogoProps {
  readonly visible: boolean;
  readonly className?: string | undefined;
}

export function NavCornerLogo({
  visible,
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
        "fixed left-3 z-chrome flex h-14 items-center pr-5 pl-3 max-sm:bottom-3 sm:top-[calc(1rem+var(--top-inset))] sm:left-4",
        !visible && "pointer-events-none",
        className,
      )}
      style={{ marginTop: "env(safe-area-inset-top)" }}
    >
      <span className="block h-9 shrink-0">
        <span
          className={cn(
            "block h-full transition-all duration-500 ease-out",
            visible ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0",
          )}
        >
          <ThemedImage
            light="/assets/logo/logo-text-light.webp"
            dark="/assets/logo/logo-text-dark.webp"
            alt={t("common.app.name")}
            width={1881}
            height={346}
            className="h-full w-auto"
          />
        </span>
      </span>
    </Link>
  );
}
