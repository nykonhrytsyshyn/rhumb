import type { JSX, ReactNode } from "react";

import { useSyncLanguage } from "../model/use-sync-language";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export interface SiteShellProps {
  readonly children: ReactNode;
}

export function SiteShell({ children }: SiteShellProps): JSX.Element {
  useSyncLanguage();

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
