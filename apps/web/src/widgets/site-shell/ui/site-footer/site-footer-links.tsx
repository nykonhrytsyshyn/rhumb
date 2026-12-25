import type { JSX } from "react";

import { Link } from "@tanstack/react-router";

import { useLocalizedPath, useT } from "@shared/i18n";

import { FOOTER_GROUPS } from "../../config/site-links";
import { FOOTER_LABEL } from "./site-footer.styles";

const LINK =
  "text-sm text-foreground/80 transition-colors hover:text-foreground";
const CELL =
  "flex flex-col gap-3 border-t p-6 md:border-t-0 md:border-l md:p-8";

export function SiteFooterLinks(): JSX.Element {
  const t = useT();
  const localize = useLocalizedPath();

  return (
    <>
      {FOOTER_GROUPS.map((group) => (
        <nav key={group.title} aria-label={t(group.title)} className={CELL}>
          <h2 className={FOOTER_LABEL}>{t(group.title)}</h2>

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
    </>
  );
}
