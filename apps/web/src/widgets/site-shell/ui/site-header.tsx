import { type JSX, useState } from "react";

import { IconBrandGithub, IconMenu2, IconX } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";

import { LanguageSwitcher } from "@features/i18n";
import { ThemeToggler } from "@features/theme";

import { SITE } from "@shared/config/site";
import { useT } from "@shared/i18n";
import { Button } from "@shared/ui/button";

import { EDITOR_PATH, NAV_LINKS } from "../config/site-links";
import { useLocalizedPath } from "../model/use-localized-path";
import { SiteNavLink } from "./site-nav-link";

export function SiteHeader(): JSX.Element {
  const t = useT();
  const localize = useLocalizedPath();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur-sm">
      <div className="flex h-12 items-stretch">
        <Link
          to={localize("/about/")}
          aria-label={t("site.nav.home")}
          className="flex w-12 shrink-0 items-center justify-center border-r"
        >
          <img
            src="/assets/logo/logo-t-light-1024.png"
            alt=""
            className="size-6 dark:hidden"
          />
          <img
            src="/assets/logo/logo-t-dark-1024.png"
            alt=""
            className="hidden size-6 dark:block"
          />
        </Link>

        <nav
          aria-label={t("site.nav.main")}
          className="hidden items-stretch lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <SiteNavLink
              key={link.id}
              path={link.path}
              className="mx-1 my-3 h-6"
            >
              {t(link.label)}
            </SiteNavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 border-l px-3">
          <Button
            variant="ghost"
            size="icon-sm"
            nativeButton={false}
            aria-label={t("site.nav.github")}
            render={
              <a href={SITE.repositoryUrl} target="_blank" rel="noreferrer" />
            }
          >
            <IconBrandGithub />
          </Button>

          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>

          <ThemeToggler />

          <Button
            variant="ghost"
            size="icon-sm"
            className="lg:hidden"
            aria-expanded={open}
            aria-label={t("site.nav.menu")}
            onClick={() => {
              setOpen((value) => !value);
            }}
          >
            {open ? <IconX /> : <IconMenu2 />}
          </Button>
        </div>

        <Link
          to={localize(EDITOR_PATH)}
          className="flex items-center bg-foreground px-4 font-mono text-[11px] font-semibold tracking-[0.14em] whitespace-nowrap text-background uppercase transition-opacity hover:opacity-90 sm:px-6"
        >
          {t("site.nav.launch")}
        </Link>
      </div>

      {open ? (
        <nav
          aria-label={t("site.nav.main")}
          className="flex flex-col border-t lg:hidden"
        >
          {NAV_LINKS.map((link) => (
            <SiteNavLink
              key={link.id}
              path={link.path}
              className="h-11 border-b"
              onNavigate={() => {
                setOpen(false);
              }}
            >
              {t(link.label)}
            </SiteNavLink>
          ))}

          <div className="p-3 sm:hidden">
            <LanguageSwitcher />
          </div>
        </nav>
      ) : null}
    </header>
  );
}
