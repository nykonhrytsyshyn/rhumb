import type { JSX } from "react";

import { useLocalizedPath } from "@widgets/site-shell";

import { AgentKitList } from "@features/agent-kit";

import { useT } from "@shared/i18n";

import { CtaLink } from "./cta-link";
import { SectionFrame } from "./section-frame";
import { SectionHeader } from "./section-header";
import { SectionTitle } from "./section-title";

export function AgentsSection(): JSX.Element {
  const t = useT();
  const localize = useLocalizedPath();

  return (
    <SectionFrame id="agents">
      <SectionHeader
        id="agents"
        label={t("site.agents.label")}
        meta={t("site.agents.meta")}
      />

      <div className="grid lg:grid-cols-2">
        <div className="lg:border-r">
          <SectionTitle
            title={t("site.agents.title")}
            accent={t("site.agents.accent")}
            text={t("site.agents.text")}
          />

          <div className="flex flex-col border-t max-lg:border-b sm:flex-row">
            <CtaLink
              to={localize("/docs/ai-agents/")}
              className="rounded-none border-0 border-b border-border sm:flex-1 sm:border-r sm:border-b-0"
            >
              {t("site.agents.docs")}
            </CtaLink>

            <CtaLink to="/llms.txt" className="rounded-none border-0 sm:flex-1">
              {t("site.agents.llms")}
            </CtaLink>
          </div>
        </div>

        <div className="flex items-center bg-drafting-grid p-6 md:p-10">
          <div className="w-full bg-background">
            <AgentKitList />
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
