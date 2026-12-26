import type { JSX } from "react";

import { LandingSection } from "@widgets/landing-section";

import { AgentKitList } from "@features/agent-kit";

import { useLocalizedPath, useT } from "@shared/i18n";

import { sectionNumber } from "../../config/sections";

export function AgentsSection(): JSX.Element {
  const t = useT();
  const localize = useLocalizedPath();

  return (
    <LandingSection id="agents">
      <LandingSection.Header
        number={sectionNumber("agents")}
        label={t("site.agents.label")}
        meta={t("site.agents.meta")}
      />

      <div className="grid lg:grid-cols-2">
        <div className="lg:border-r">
          <LandingSection.Title
            title={t("site.agents.title")}
            accent={t("site.agents.accent")}
            text={t("site.agents.text")}
          />

          <div className="flex flex-col border-t max-lg:border-b sm:flex-row">
            <LandingSection.Cta
              to={localize("/docs/ai-agents/")}
              placement="docked"
              divider="bottom"
              className="sm:flex-1 sm:border-r sm:border-b-0"
            >
              {t("site.agents.docs")}
            </LandingSection.Cta>

            <LandingSection.Cta
              to="/llms.txt"
              placement="docked"
              className="sm:flex-1"
            >
              {t("site.agents.llms")}
            </LandingSection.Cta>
          </div>
        </div>

        <div className="flex items-center bg-drafting-grid p-6 md:p-10">
          <div className="w-full bg-background">
            <AgentKitList />
          </div>
        </div>
      </div>
    </LandingSection>
  );
}
