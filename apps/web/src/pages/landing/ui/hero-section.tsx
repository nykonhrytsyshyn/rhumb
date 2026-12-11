import type { JSX } from "react";

import { useT } from "@shared/i18n";
import { cn } from "@shared/lib/cn";

import "../landing.css";
import type { IntroKind } from "../lib/resolve-intro-kind";
import { HeroActions } from "./hero-actions";
import { HeroBackdrop } from "./hero-backdrop";
import { HeroSectionNav } from "./hero-section-nav";

export interface HeroSectionProps {
  readonly intro?: IntroKind;
  readonly onIntroDone?: () => void;
}

export function HeroSection({
  intro = "none",
  onIntroDone,
}: HeroSectionProps): JSX.Element {
  const t = useT();
  const playing = intro === "full";
  const brief = intro === "brief";

  return (
    <section
      id="overview"
      data-landing-section="overview"
      className="relative isolate z-20 flex min-h-svh flex-col overflow-hidden border-b bg-background text-foreground"
    >
      <HeroBackdrop introPlaying={playing} onIntroDone={onIntroDone} />

      <div className="relative flex flex-1 flex-col p-4 max-sm:pb-24">
        <div
          className={cn(
            "grid grid-cols-2 items-start gap-4 sm:grid-cols-3",
            playing && "intro-chrome",
            brief && "rise",
          )}
        >
          <HeroSectionNav />

          <h1 className="mx-auto max-w-56 text-center text-xs leading-5 font-normal text-balance text-foreground/80 uppercase max-sm:text-end">
            {t("site.hero.title")}
          </h1>
        </div>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">
          <div
            className={cn(
              "w-[min(86vw,40rem,110svh)]",
              playing && "intro-logo",
              brief && "rise [--d:80ms]",
            )}
          >
            <img
              src="/assets/logo/logo-text-light.webp"
              alt={t("common.app.name")}
              width={1881}
              height={346}
              className="h-auto w-full dark:hidden"
            />
            <img
              src="/assets/logo/logo-text-dark.webp"
              alt=""
              width={1881}
              height={346}
              className="hidden h-auto w-full dark:block"
            />
          </div>
        </div>

        <div
          className={cn(
            "relative mt-auto grid items-end gap-6 md:grid-cols-[1fr_auto_1fr]",
            playing && "intro-chrome",
            brief && "rise [--d:160ms]",
          )}
        >
          <div className="flex flex-col gap-6">
            <p className="text-[11px] text-foreground/70 uppercase max-md:hidden">
              MIT License
            </p>
          </div>

          <HeroActions />

          <p className="text-right text-[11px] text-foreground/70 uppercase max-md:text-center">
            Nykon Hrytsyshyn © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </section>
  );
}
