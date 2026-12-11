import type { JSX } from "react";

import { IconArrowUpRight } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";

import { useLocalizedPath } from "@widgets/site-shell";

import { useT } from "@shared/i18n";

export function HeroActions(): JSX.Element {
  const t = useT();
  const localize = useLocalizedPath();

  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
        <Link
          to={localize("/")}
          className="group inline-flex items-center gap-2 bg-foreground p-1 text-2xl tracking-tight text-background transition-opacity hover:bg-background hover:text-foreground sm:text-3xl"
        >
          {t("site.hero.open")}
          <IconArrowUpRight className="size-7 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>

        <Link
          to={localize("/docs/")}
          className="border-b border-foreground/40 p-1 text-2xl tracking-tight text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background sm:text-3xl"
        >
          {t("site.hero.docs")}
        </Link>
      </div>

      <p className="text-xs text-foreground/70 uppercase">
        {t("site.hero.chips.formats")}
      </p>
    </div>
  );
}
