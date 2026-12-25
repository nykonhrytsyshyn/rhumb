import type { JSX } from "react";

import { LandingSection } from "@widgets/landing-section";

import { BLOCK_PREVIEWS, DOCS_BLOCK_ROWS } from "@shared/config/docs-rows";
import { useLocalizedPath, useT } from "@shared/i18n";
import { Reveal } from "@shared/ui/reveal";

import { sectionNumber } from "../../config/sections";
import { BlockPreviewFigure } from "./block-preview-figure";

export function BlocksSection(): JSX.Element {
  const t = useT();
  const localize = useLocalizedPath();

  return (
    <LandingSection id="blocks">
      <LandingSection.Header
        number={sectionNumber("blocks")}
        label={t("site.blocks.label")}
        meta={t("site.blocks.meta", { count: DOCS_BLOCK_ROWS.length })}
      />
      <LandingSection.Title
        title={t("site.blocks.title")}
        accent={t("site.blocks.accent")}
        text={t("site.blocks.text")}
        side="center"
        className="min-w-full"
      />

      <ul className="grid border-t sm:grid-cols-2 lg:grid-cols-3">
        {DOCS_BLOCK_ROWS.map(([code, key], index) => {
          const preview = BLOCK_PREVIEWS[key];

          return (
            <Reveal
              as="li"
              key={key}
              delay={(index % 3) * 60}
              className="group flex border-b transition-colors hover:bg-muted/50 sm:border-r sm:nth-[2n]:border-r-0 lg:nth-[2n]:border-r lg:nth-[3n]:border-r-0"
            >
              <div className="flex min-w-0 flex-1 flex-col gap-3 p-5">
                <span className="font-mono text-[11px] text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <code className="w-fit rounded-md border bg-muted/50 px-2 py-1 font-mono text-sm transition-colors group-hover:bg-foreground group-hover:text-background">
                  {code}
                </code>

                <span className="text-sm text-foreground/80">{t(key)}</span>
              </div>

              {preview === undefined ? null : (
                <BlockPreviewFigure preview={preview} />
              )}
            </Reveal>
          );
        })}
      </ul>

      <LandingSection.Link to={localize("/docs/blocks/")}>
        {t("site.blocks.link")}
      </LandingSection.Link>
    </LandingSection>
  );
}
