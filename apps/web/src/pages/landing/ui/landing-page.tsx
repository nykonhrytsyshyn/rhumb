import type { JSX } from "react";

import { SiteShell, useRouteLanguage } from "@widgets/site-shell";

import { useT, withLanguagePrefix } from "@shared/i18n";
import { usePageMeta } from "@shared/lib/use-page-meta";

import { AgentsSection } from "./agents-section";
import { BlocksSection } from "./blocks-section";
import { EditorSection } from "./editor-section";
import { HeroSection } from "./hero-section";
import { PrinciplesSection } from "./principles-section";
import { SectionRail } from "./section-rail";
import { StandardsSection } from "./standards-section";
import { StartSection } from "./start-section";

export function LandingPage(): JSX.Element {
  const t = useT();
  const language = useRouteLanguage();

  usePageMeta({
    title: t("site.meta.landingTitle"),
    description: t("site.meta.landingDescription"),
    path: withLanguagePrefix("/about/", language),
    language,
  });

  return (
    <SiteShell>
      <SectionRail />
      <HeroSection />
      <EditorSection />
      <StandardsSection />
      <PrinciplesSection />
      <AgentsSection />
      <BlocksSection />
      <StartSection />
    </SiteShell>
  );
}
