import type { JSX } from "react";

import { SiteShell, useRouteLanguage } from "@widgets/site-shell";

import { useT, withLanguagePrefix } from "@shared/i18n";
import { usePageMeta } from "@shared/lib/use-page-meta";

import { useIntro } from "../model/use-intro";
import { AgentsSection } from "./agents-section";
import { BlocksSection } from "./blocks-section";
import { EditorSection } from "./editor-section";
import { HeroIntro } from "./hero-intro";
import { HeroSection } from "./hero-section";
import { PrinciplesSection } from "./principles-section";
import { SectionRail } from "./section-rail";
import { StandardsSection } from "./standards-section";
import { StartSection } from "./start-section";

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
    <SiteShell logoAfter="overview" introPlaying={intro.playing}>
      {intro.playing ? <HeroIntro onDone={intro.finish} /> : null}
      <SectionRail />
      <HeroSection introPlaying={intro.playing} />
      <EditorSection />
      <StandardsSection />
      <PrinciplesSection />
      <AgentsSection />
      <BlocksSection />
      <StartSection />
    </SiteShell>
  );
}
