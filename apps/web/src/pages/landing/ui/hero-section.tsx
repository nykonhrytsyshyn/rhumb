import type { JSX } from "react";

import { IconArrowRight } from "@tabler/icons-react";

import { useLocalizedPath } from "@widgets/site-shell";

import { useT } from "@shared/i18n";

import "../landing.css";
import { CtaLink } from "./cta-link";

export function HeroSection(): JSX.Element {
  const t = useT();
  const localize = useLocalizedPath();

  return (
    <section
      id="overview"
      data-landing-section="overview"
      className="relative overflow-hidden border-b"
    >
      <div className="landing-grid absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-[calc(100dvh-3rem)] max-w-7xl flex-col items-center justify-center gap-8 px-6 py-20 text-center">
        <img
          src="/assets/logo/logo-text-light.png"
          alt={t("common.app.name")}
          width={1900}
          height={454}
          className="h-auto w-[min(88vw,40rem)] dark:hidden"
        />
        <img
          src="/assets/logo/logo-text-dark.png"
          alt=""
          width={2850}
          height={681}
          className="hidden h-auto w-[min(88vw,40rem)] dark:block"
        />

        <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          {t("site.hero.title")}
        </h1>

        <p className="max-w-xl text-base text-muted-foreground md:text-lg">
          {t("site.hero.text")}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <CtaLink to={localize("/")} primary>
            {t("site.hero.open")}
            <IconArrowRight className="size-4" />
          </CtaLink>
          <CtaLink to={localize("/docs/")}>{t("site.hero.docs")}</CtaLink>
        </div>
      </div>
    </section>
  );
}
