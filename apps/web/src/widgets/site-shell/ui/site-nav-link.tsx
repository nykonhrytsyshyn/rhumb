import type { JSX, ReactNode } from "react";

import { Link, useRouterState } from "@tanstack/react-router";

import { stripLanguagePrefix } from "@shared/i18n";
import { cn } from "@shared/lib/cn";

import { useLocalizedPath } from "../model/use-localized-path";

export interface SiteNavLinkProps {
  readonly path: string;
  readonly children: ReactNode;
  readonly className?: string;
  readonly onNavigate?: () => void;
}

export function SiteNavLink({
  path,
  children,
  className,
  onNavigate,
}: SiteNavLinkProps): JSX.Element {
  const localize = useLocalizedPath();
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const active = stripLanguagePrefix(pathname) === path;

  return (
    <Link
      to={localize(path)}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center px-3 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors",
        active
          ? "bg-foreground text-background"
          : "text-muted-foreground hover:text-foreground",
        className,
      )}
    >
      {children}
    </Link>
  );
}
