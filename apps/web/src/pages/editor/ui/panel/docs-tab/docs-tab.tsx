import type { JSX } from "react";

import { IconBook, IconInfoCircle } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";

import { useI18n, withLanguagePrefix } from "@shared/i18n";
import { cn } from "@shared/lib/cn";
import { Accordion } from "@shared/ui/accordion";
import { ButtonGroup, buttonVariants } from "@shared/ui/button";

import { DOCS_SECTIONS } from "../../../config/docs-sections";
import { useScrollMemory } from "../../../lib/use-scroll-memory";
import { useDocsState } from "../../../model/use-docs-state";
import { DocsSectionView } from "./docs-section";

export function DocsTab(): JSX.Element {
  const { language, t } = useI18n();
  const { open, setOpen } = useDocsState();
  const ref = useScrollMemory("docs");

  return (
    <div ref={ref} className="flex flex-col gap-5 p-4 text-sm">
      <img
        src="/assets/logo/logo-text-light.webp"
        alt={t("common.app.name")}
        width={1881}
        height={346}
        className="block h-auto w-full object-contain dark:hidden"
      />

      <img
        src="/assets/logo/logo-text-dark.webp"
        alt={t("common.app.name")}
        width={1881}
        height={346}
        className="hidden h-auto w-full object-contain dark:block"
      />

      <p className="text-muted-foreground">{t("docs.intro")}</p>

      <ButtonGroup className="w-full">
        <Link
          to={withLanguagePrefix("/about/", language)}
          data-slot="button"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "min-w-0 flex-1 overflow-hidden",
          )}
        >
          <IconInfoCircle className="shrink-0" />
          <span className="min-w-0 truncate">{t("docs.links.about")}</span>
        </Link>

        <Link
          to={withLanguagePrefix("/docs/", language)}
          data-slot="button"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "min-w-0 flex-1 overflow-hidden",
          )}
        >
          <IconBook className="shrink-0" />
          <span className="min-w-0 truncate">{t("docs.links.full")}</span>
        </Link>
      </ButtonGroup>

      <Accordion
        multiple
        value={[...open]}
        onValueChange={(next) => {
          setOpen(next);
        }}
      >
        {DOCS_SECTIONS.map((section) => (
          <DocsSectionView key={section.id} section={section} />
        ))}
      </Accordion>
    </div>
  );
}
