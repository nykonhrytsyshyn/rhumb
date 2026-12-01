import type { JSX } from "react";

import { IconArrowRight } from "@tabler/icons-react";

import { useLocalizedPath } from "@widgets/site-shell";

import { useT } from "@shared/i18n";

import { CtaLink } from "./cta-link";
import { SectionFrame } from "./section-frame";
import { SectionHeader } from "./section-header";
import { SectionTitle } from "./section-title";

export function StartSection(): JSX.Element {
  const t = useT();
  const localize = useLocalizedPath();

  return (
    <SectionFrame id="start" last>
      <SectionHeader
        id="start"
        label={t("site.start.label")}
        meta={t("site.start.meta")}
      />
      <SectionTitle
        title={t("site.start.title")}
        accent={t("site.start.accent")}
        text={t("site.start.text")}
      />

      <div className="flex flex-wrap gap-3 px-6 pb-16 md:px-10">
        <CtaLink to={localize("/")} primary>
          {t("site.start.open")}
          <IconArrowRight className="size-4" />
        </CtaLink>

        <CtaLink to={localize("/docs/")}>{t("site.start.docs")}</CtaLink>
      </div>
    </SectionFrame>
  );
}
