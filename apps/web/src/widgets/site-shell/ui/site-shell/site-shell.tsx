import type { JSX, ReactNode } from "react";

import { useSyncLanguage } from "../../model/use-sync-language";
import { SiteNavigation } from "../navigation/site-navigation";
import { SiteFooter } from "../site-footer";

export interface SiteShellProps {
  readonly children: ReactNode;
  readonly back?: boolean;
  readonly logoAfter?: string;
  readonly introPlaying?: boolean | undefined;
}

export function SiteShell({
  children,
  back,
  logoAfter,
  introPlaying = false,
}: SiteShellProps): JSX.Element {
  useSyncLanguage();

  return (
    <div className="flex min-h-[calc(100dvh-var(--top-inset))] flex-col bg-background text-foreground max-sm:pb-20">
      <SiteNavigation
        back={back}
        logoAfter={logoAfter}
        introPlaying={introPlaying}
      />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
