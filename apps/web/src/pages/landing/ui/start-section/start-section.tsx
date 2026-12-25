import type { JSX } from "react";

import { IconArrowRight } from "@tabler/icons-react";

import { LandingSection } from "@widgets/landing-section";

import { useLocalizedPath, useT } from "@shared/i18n";
import { FlowLines } from "@shared/ui/flow-lines";
import { Reveal } from "@shared/ui/reveal";

import { sectionNumber } from "../../config/sections";

export function StartSection(): JSX.Element {
  const t = useT();
  const localize = useLocalizedPath();

  return (
    <LandingSection id="start" last>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <FlowLines className="opacity-80" />
      </div>

      <LandingSection.Header
        number={sectionNumber("start")}
        label={t("site.start.label")}
        meta={t("site.start.meta")}
      />

      <div className="relative">
        <LandingSection.Title
          title={t("site.start.title")}
          accent={t("site.start.accent")}
          text={t("site.start.text")}
        />

        <Reveal
          delay={150}
          className="flex flex-wrap gap-3 px-6 pb-20 md:px-10"
        >
          <LandingSection.Cta to={localize("/")} primary>
            {t("site.start.open")}
            <IconArrowRight className="size-4" />
          </LandingSection.Cta>

          <LandingSection.Cta to={localize("/docs/")}>
            {t("site.start.docs")}
          </LandingSection.Cta>
        </Reveal>
      </div>
    </LandingSection>
  );
}
