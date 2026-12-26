import type { JSX } from "react";

import {
  IconBrandOpenSource,
  IconBrowser,
  IconLanguage,
  IconRobot,
  IconShieldCheck,
  IconWifiOff,
} from "@tabler/icons-react";

import { LandingSection } from "@widgets/landing-section";

import { useT } from "@shared/i18n";
import { Reveal } from "@shared/ui/reveal";

import { sectionNumber } from "../../config/sections";

const ITEMS = [
  { id: "open", icon: IconBrandOpenSource },
  { id: "local", icon: IconBrowser },
  { id: "offline", icon: IconWifiOff },
  { id: "strict", icon: IconShieldCheck },
  { id: "agents", icon: IconRobot },
  { id: "languages", icon: IconLanguage },
] as const;

export function PrinciplesSection(): JSX.Element {
  const t = useT();

  return (
    <LandingSection id="principles">
      <LandingSection.Header
        number={sectionNumber("principles")}
        label={t("site.principles.label")}
        meta={t("site.principles.meta")}
      />
      <LandingSection.Title
        title={t("site.principles.title")}
        accent={t("site.principles.accent")}
        text={t("site.principles.text")}
        side="center"
        className="min-w-full"
      />

      <ul className="grid border-t sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map(({ id, icon: Icon }, index) => (
          <Reveal
            as="li"
            key={id}
            delay={(index % 3) * 80}
            className="group flex flex-col gap-4 border-b p-6 transition-colors hover:bg-muted/50 sm:border-r sm:nth-[2n]:border-r-0 lg:nth-[2n]:border-r lg:nth-[3n]:border-r-0 lg:nth-last-[-n+3]:border-b-0"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border transition-colors group-hover:bg-foreground group-hover:text-background">
                <Icon className="size-5 text-muted-foreground group-hover:text-background" />
              </span>

              <span className="font-mono text-[11px] text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <h3 className="text-lg font-semibold tracking-tight">
              {t(`site.principles.items.${id}.title`)}
            </h3>

            <p className="text-sm text-muted-foreground">
              {t(`site.principles.items.${id}.text`)}
            </p>
          </Reveal>
        ))}
      </ul>
    </LandingSection>
  );
}
