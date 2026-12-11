import { type JSX, useCallback, useState } from "react";

import { useCloseOnNavigate } from "../../model/use-close-on-navigate";
import { useScrolledPast } from "../../model/use-scrolled-past";
import { NavBackButton } from "./nav-back-button";
import { NavBar } from "./nav-bar";
import { NavCornerLogo } from "./nav-corner-logo";
import { NavMenu } from "./nav-menu";
import { NavMenuButton } from "./nav-menu-button";

export interface SiteNavigationProps {
  readonly back?: boolean;
  readonly backFallback?: string;
  readonly logoAfter?: string;
  readonly introPlaying?: boolean | undefined;
}

export function SiteNavigation({
  back = false,
  backFallback = "/about/",
  logoAfter,
  introPlaying = false,
}: SiteNavigationProps): JSX.Element {
  const [open, setOpen] = useState(false);
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const logoVisible = useScrolledPast(logoAfter ?? null);

  const close = useCallback(() => {
    setOpen(false);
  }, []);

  useCloseOnNavigate(close);

  return (
    <div className={introPlaying ? "intro-chrome relative z-90" : "contents"}>
      <NavCornerLogo
        visible={logoVisible}
        className={back ? "max-sm:hidden" : undefined}
      />

      <NavBar menuHost={setHost}>
        {back ? <NavBackButton fallback={backFallback} /> : null}

        <NavMenuButton
          open={open}
          onToggle={() => {
            setOpen((value) => !value);
          }}
        />

        <NavMenu open={open} onOpenChange={setOpen} host={host} />
      </NavBar>
    </div>
  );
}
