import type { JSX } from "react";

import { Link } from "@tanstack/react-router";

import { SITE } from "@shared/config/site";
import { useT } from "@shared/i18n";
import { Button } from "@shared/ui/button";

import { FOOTER_GROUPS } from "../config/site-links";
import { useLocalizedPath } from "../model/use-localized-path";

const LINK =
  "text-sm text-foreground/80 transition-colors hover:text-foreground";
const LABEL = "text-[11px] tracking-[0.14em] text-muted-foreground uppercase";
const CELL =
  "flex flex-col gap-3 border-t p-6 md:border-t-0 md:border-l md:p-8";

export function SiteFooter(): JSX.Element {
  const t = useT();
  const localize = useLocalizedPath();

  return (
    <footer className="border-t max-sm:border-b">
      {/* Footer content */}
      <div className="mx-auto grid max-w-7xl md:grid-cols-5 xl:border-x">
        {/* Logo and tagline */}
        <div className="flex flex-col gap-4 p-6 md:col-span-2 md:p-8">
          <img
            src="/assets/logo/text-light.webp"
            alt={SITE.name}
            width={2211}
            height={364}
            className="h-8 w-auto self-start dark:hidden"
          />
          <img
            src="/assets/logo/text-dark.webp"
            alt={SITE.name}
            width={2211}
            height={364}
            className="hidden h-8 w-auto self-start dark:block"
          />

          <p className="max-w-xs text-muted-foreground">
            {t("site.footer.tagline")}
          </p>
        </div>

        {/* Footer links */}
        {FOOTER_GROUPS.map((group) => (
          <nav key={group.title} aria-label={t(group.title)} className={CELL}>
            <h2 className={LABEL}>{t(group.title)}</h2>

            {group.links.map((link) =>
              link.file === true ? (
                <a key={link.id} href={link.path} className={LINK}>
                  {t(link.label)}
                </a>
              ) : (
                <Link key={link.id} to={localize(link.path)} className={LINK}>
                  {t(link.label)}
                </Link>
              ),
            )}
          </nav>
        ))}
      </div>

      {/* Footer bottom */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 border-t px-6 py-4 md:px-8 xl:border-x">
        {/* Copyright and version */}
        <span className={LABEL}>
          {t("site.footer.copyright", {
            year: new Date().getFullYear(),
            version: SITE.version,
          })}
        </span>

        {/* Additional links */}
        <nav className="flex">
          <Button size="xs" variant="text" className={LABEL}>
            <a href={SITE.repositoryUrl} target="_blank" rel="noreferrer">
              {t("site.footer.repository")}
            </a>
          </Button>

          <Button size="xs" variant="text" className={LABEL}>
            <a href="/.well-known/security.txt">{t("site.footer.security")}</a>
          </Button>

          <Button size="xs" variant="text" className={LABEL}>
            <a href={SITE.author.url} target="_blank" rel="noreferrer">
              {t("site.footer.author")}
            </a>
          </Button>
        </nav>
      </div>
    </footer>
  );
}
