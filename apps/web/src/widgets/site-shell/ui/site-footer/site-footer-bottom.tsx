import type { JSX } from "react";

import { Link } from "@tanstack/react-router";

import { SITE } from "@shared/config/site";
import { useLocalizedPath, useT } from "@shared/i18n";
import { Button } from "@shared/ui/button";

import { FOOTER_LABEL } from "./site-footer.styles";

export function SiteFooterBottom(): JSX.Element {
  const t = useT();
  const localize = useLocalizedPath();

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
      <nav className="flex flex-wrap">
        {(
          [
            ["/privacy/", "site.footer.privacy"],
            ["/terms/", "site.footer.terms"],
            ["/license/", "site.footer.licenseLink"],
          ] as const
        ).map(([path, label]) => (
          <Button key={path} size="xs" variant="text" className={FOOTER_LABEL}>
            <Link to={localize(path)}>{t(label)}</Link>
          </Button>
        ))}

        <Button size="xs" variant="text" className={FOOTER_LABEL}>
          <a href={SITE.repositoryUrl} target="_blank" rel="noreferrer">
            {t("site.footer.repository")}
          </a>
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
