import type { JSX } from "react";

import { SiteShell } from "@widgets/site-shell";

import { useRouteLanguage, useT, withLanguagePrefix } from "@shared/i18n";
import { usePageMeta } from "@shared/lib/use-page-meta";

import { useIntro } from "../../model/use-intro";
import { AgentsSection } from "../agents-section";
import { BlocksSection } from "../blocks-section";
import { EditorSection } from "../editor-section";
import { HeroSection } from "../hero";
import { PrinciplesSection } from "../principles-section";
import { SectionRail } from "../section-rail";
import { StandardsSection } from "../standards-section";
import { StartSection } from "../start-section";

export function LandingPage(): JSX.Element {
  const t = useT();
  const language = useRouteLanguage();
  const intro = useIntro();

  usePageMeta({
    title: t("site.meta.landingTitle"),
    description: t("site.meta.landingDescription"),
    path: withLanguagePrefix("/about/", language),
    language,
  });

  return (
    <SiteShell logoAfter="overview" introPlaying={intro.kind === "full"}>
      <HeroSection intro={intro.kind} onIntroDone={intro.finish} />
      <SectionRail />
      <EditorSection />
      <StandardsSection />
      <PrinciplesSection />
      <AgentsSection />
      <BlocksSection />
      <StartSection />
    </SiteShell>
  );
}
