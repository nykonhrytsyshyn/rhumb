import type { JSX } from "react";

import { SITE } from "@shared/config/site";
import { useT } from "@shared/i18n";
import { Button } from "@shared/ui/button";

import { FOOTER_LABEL } from "./site-footer.styles";

export function SiteFooterBottom(): JSX.Element {
  const t = useT();

  return (
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 border-t px-6 py-4 md:px-8 xl:border-x">
      {/* Copyright and version */}
      <span className={FOOTER_LABEL}>
        {t("site.footer.copyright", {
          year: new Date().getFullYear(),
          version: SITE.version,
        })}
      </span>

      {/* Additional links */}
      <nav className="flex">
        <Button size="xs" variant="text" className={FOOTER_LABEL}>
          <a href={SITE.repositoryUrl} target="_blank" rel="noreferrer">
            {t("site.footer.repository")}
          </a>
        </Button>

        <Button size="xs" variant="text" className={FOOTER_LABEL}>
          <a href="/.well-known/security.txt">{t("site.footer.security")}</a>
        </Button>

        <Button size="xs" variant="text" className={FOOTER_LABEL}>
          <a href={SITE.author.url} target="_blank" rel="noreferrer">
            {t("site.footer.author")}
          </a>
        </Button>
      </nav>
    </div>
  );
}
