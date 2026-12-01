import type { JSX } from "react";

import { IconArrowRight } from "@tabler/icons-react";

import { useLocalizedPath } from "@widgets/site-shell";

import { useT } from "@shared/i18n";
import { FlowLines } from "@shared/ui/flow-lines";
import { Reveal } from "@shared/ui/reveal";

import { CtaLink } from "./cta-link";
import { SectionFrame } from "./section-frame";
import { SectionHeader } from "./section-header";
import { SectionTitle } from "./section-title";

export function StartSection(): JSX.Element {
  const t = useT();
  const localize = useLocalizedPath();

  return (
    <SectionFrame id="start" last>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <FlowLines className="opacity-80" />
      </div>

      <SectionHeader
        id="start"
        label={t("site.start.label")}
        meta={t("site.start.meta")}
      />

      <div className="relative">
        <SectionTitle
          title={t("site.start.title")}
          accent={t("site.start.accent")}
          text={t("site.start.text")}
        />

        <Reveal
          delay={150}
          className="flex flex-wrap gap-3 px-6 pb-20 md:px-10"
        >
          <CtaLink to={localize("/")} primary>
            {t("site.start.open")}
            <IconArrowRight className="size-4" />
          </CtaLink>

          <CtaLink to={localize("/docs/")}>{t("site.start.docs")}</CtaLink>
        </Reveal>
      </div>
    </SectionFrame>
  );
}
