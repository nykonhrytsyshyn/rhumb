import type { JSX } from "react";

import { IconArrowRight } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";

import { ProfileRegistry } from "@rhumb/profiles";

import { useLocalizedPath } from "@widgets/site-shell";

import { useT } from "@shared/i18n";
import { Badge } from "@shared/ui/badge";

import { SectionFrame } from "./section-frame";
import { SectionHeader } from "./section-header";
import { SectionTitle } from "./section-title";

const PROFILES = [...ProfileRegistry.withBuiltins().list()];

export function StandardsSection(): JSX.Element {
  const t = useT();
  const localize = useLocalizedPath();
  const unit = t("site.standards.unit");

  return (
    <SectionFrame id="standards">
      <SectionHeader
        id="standards"
        label={t("site.standards.label")}
        meta={t("site.standards.meta")}
      />
      <SectionTitle
        title={t("site.standards.title")}
        accent={t("site.standards.accent")}
        text={t("site.standards.text")}
      />

      <div className="grid border-t md:grid-cols-2">
        {PROFILES.map((profile) => (
          <article
            key={profile.id}
            className="flex flex-col justify-between border-b md:border-r md:last:border-r-0"
          >
            <header className="flex items-center justify-between gap-4 p-6 md:p-10">
              <h3 className="text-2xl font-semibold tracking-tight">
                {profile.title}
              </h3>

              <Badge
                variant="outline"
                className="font-mono text-[12px] tracking-[0.14em] uppercase"
              >
                {t("site.standards.builtIn")}
              </Badge>
            </header>

            <dl className="grid grid-cols-3 border-t">
              {[
                [t("site.standards.grid"), `${String(profile.grid)} ${unit}`],
                [
                  t("site.standards.line"),
                  `${String(profile.line.width)} ${unit}`,
                ],
                [
                  t("site.standards.font"),
                  `${String(profile.font.size)} ${unit}`,
                ],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-col gap-1 border-r p-4 last:border-r-0"
                >
                  <dt className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                    {label}
                  </dt>

                  <dd className="font-mono text-lg">{value}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>

      <div className="px-6 py-5 md:px-10">
        <Link
          to={localize("/docs/standards/")}
          className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] uppercase hover:underline"
        >
          {t("site.standards.link")}

          <IconArrowRight className="size-4" />
        </Link>
      </div>
    </SectionFrame>
  );
}
