import type { JSX } from "react";

import { IconArrowRight } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";

import { ProfileRegistry } from "@rhumb/profiles";

import { useLocalizedPath } from "@widgets/site-shell";

import { useT } from "@shared/i18n";
import { Badge } from "@shared/ui/badge";
import { Reveal } from "@shared/ui/reveal";

import { IsoBlueprint } from "./iso-blueprint";
import { SectionFrame } from "./section-frame";
import { SectionHeader } from "./section-header";
import { SectionTitle } from "./section-title";

const ISO = ProfileRegistry.withBuiltins()
  .list()
  .find((profile) => profile.id === "iso-5807");

export function StandardsSection(): JSX.Element {
  const t = useT();
  const localize = useLocalizedPath();
  const unit = t("site.standards.unit");

  const rows =
    ISO === undefined
      ? []
      : [
          [t("site.standards.grid"), `${String(ISO.grid)} ${unit}`],
          [t("site.standards.line"), `${String(ISO.line.width)} ${unit}`],
          [t("site.standards.thick"), `${String(ISO.line.thickWidth)} ${unit}`],
          [t("site.standards.font"), `${String(ISO.font.size)} ${unit}`],
          [
            t("site.standards.arrow"),
            `${String(ISO.line.arrow.length)} × ${String(ISO.line.arrow.width)} ${unit}`,
          ],
          [t("site.standards.gap"), `${String(ISO.spacing.node)} ${unit}`],
        ];

  return (
    <SectionFrame id="standards">
      <SectionHeader
        id="standards"
        label={t("site.standards.label")}
        meta={t("site.standards.meta")}
      />

      <div className="grid lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col justify-between">
          <SectionTitle
            title={t("site.standards.title")}
            accent={t("site.standards.accent")}
            text={t("site.standards.text")}
          />

          <div className="px-6 py-5 md:px-10">
            <Link
              to={localize("/docs/standards/")}
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] uppercase hover:underline"
            >
              {t("site.standards.link")}

              <IconArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        {ISO === undefined ? null : (
          <Reveal
            as="article"
            delay={120}
            className="flex flex-col border-t lg:border-t-0 lg:border-l"
          >
            <header className="flex items-center justify-between gap-4 p-6 md:p-10">
              <h3 className="text-3xl font-semibold tracking-tight">
                {ISO.title}
              </h3>

              <Badge
                variant="outline"
                className="font-mono text-[12px] tracking-[0.14em] uppercase"
              >
                {t("site.standards.builtIn")}
              </Badge>
            </header>

            <div className="flex flex-1 items-center justify-center border-t bg-drafting-grid p-6">
              <IsoBlueprint
                width={ISO.shapes.process.minWidth}
                height={ISO.shapes.process.minHeight}
                unit={unit}
              />
            </div>

            <dl className="grid grid-cols-2 divide-x divide-y border-t sm:grid-cols-3">
              {rows.map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-col gap-1 bg-background p-4 transition-colors hover:bg-muted"
                >
                  <dt className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                    {label}
                  </dt>

                  <dd className="font-mono text-lg">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>
    </SectionFrame>
  );
}
