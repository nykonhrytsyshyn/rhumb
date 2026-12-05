import type { CSSProperties, JSX } from "react";

import { IconArrowRight } from "@tabler/icons-react";

import { useLocalizedPath } from "@widgets/site-shell";

import { useT } from "@shared/i18n";
import { cn } from "@shared/lib/cn";
import { Badge } from "@shared/ui/badge";
import { FlowLines } from "@shared/ui/flow-lines";

import "../landing.css";
import { CtaLink } from "./cta-link";

const CHIPS = ["formats", "open", "offline"] as const;

function delay(seconds: number): CSSProperties {
  return { "--d": `${String(seconds)}s` } as CSSProperties;
}

export interface HeroSectionProps {
  readonly introPlaying?: boolean;
}

export function HeroSection({
  introPlaying = false,
}: HeroSectionProps): JSX.Element {
  const t = useT();
  const localize = useLocalizedPath();

  return (
    <section
      id="overview"
      data-landing-section="overview"
      className="relative overflow-hidden border-b"
      style={{ "--reveal-base": introPlaying ? "1s" : "0s" } as CSSProperties}
    >
      <div className="absolute inset-0 opacity-60" aria-hidden="true" />
      <FlowLines className="opacity-70" />

      <div className="relative mx-auto grid min-h-svh max-w-360 items-center gap-12 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="flex flex-col items-start gap-7 max-lg:pt-6">
          <div
            id="hero-logo"
            className={cn("w-[min(88vw,28rem)]", introPlaying && "intro-logo")}
          >
            <img
              src="/assets/logo/logo-text-light.png"
              alt={t("common.app.name")}
              width={1900}
              height={454}
              className="h-auto w-full dark:hidden"
            />
            <img
              src="/assets/logo/logo-text-dark.png"
              alt=""
              width={2850}
              height={681}
              className="hidden h-auto w-full dark:block"
            />
          </div>

          <h1
            className="rise max-w-xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
            style={delay(0.1)}
          >
            {t("site.hero.title")}
          </h1>

          <p
            className="rise max-w-lg text-base text-muted-foreground md:text-lg"
            style={delay(0.2)}
          >
            {t("site.hero.text")}
          </p>

          <div
            className="rise flex flex-wrap items-center gap-3"
            style={delay(0.3)}
          >
            <CtaLink to={localize("/")} primary>
              {t("site.hero.open")}
              <IconArrowRight className="size-4" />
            </CtaLink>

            <CtaLink to={localize("/docs/")}>{t("site.hero.docs")}</CtaLink>
          </div>

          <div className="rise flex flex-wrap gap-2" style={delay(0.4)}>
            {CHIPS.map((chip) => (
              <Badge
                key={chip}
                variant="outline-blurred"
                className="tracking-[0.14em]"
              >
                {t(`site.hero.chips.${chip}`)}
              </Badge>
            ))}
          </div>
        </div>

        <img
          src="/assets/mockup/multidevice.webp"
          alt={t("site.hero.phoneAlt")}
          width={1920}
          height={992}
          className="block h-auto w-full max-sm:hidden"
        />
      </div>
    </section>
  );
}
