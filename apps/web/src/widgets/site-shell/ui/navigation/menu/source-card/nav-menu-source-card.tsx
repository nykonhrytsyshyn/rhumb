import type { JSX } from "react";

import { IconArrowUpRight, IconBrandGithub } from "@tabler/icons-react";

import { SITE } from "@shared/config/site";
import { useT } from "@shared/i18n";

export function NavMenuSourceCard(): JSX.Element {
  const t = useT();

  return (
    <a
      href={SITE.repositoryUrl}
      target="_blank"
      rel="noreferrer"
      className="group col-span-full flex max-h-22 animate-in items-center gap-5 bg-background p-5 transition-colors duration-300 fade-in-0 fill-mode-both [animation-delay:520ms] hover:bg-muted"
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border text-muted-foreground">
        <IconBrandGithub className="size-6" />
      </span>

      <span className="flex flex-1 flex-col">
        <span className="text-lg font-semibold tracking-tight">
          {t("site.menu.source.title")}
        </span>
        <span className="text-sm text-muted-foreground">
          {t("site.menu.source.text")}
        </span>
      </span>

      <IconArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}
