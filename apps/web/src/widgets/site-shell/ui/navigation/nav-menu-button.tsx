import type { JSX } from "react";

import { IconMenu2, IconX } from "@tabler/icons-react";

import { useT } from "@shared/i18n";
import { Button } from "@shared/ui/button";

export interface NavMenuButtonProps {
  readonly open: boolean;
  readonly onToggle: () => void;
}

export function NavMenuButton({
  open,
  onToggle,
}: NavMenuButtonProps): JSX.Element {
  const t = useT();

  return (
    <Button
      variant="outline-blurred"
      aria-label={t("site.nav.menu")}
      aria-expanded={open}
      onClick={onToggle}
      className="relative z-110 size-14 rounded-full"
    >
      <span
        key={open ? "x" : "menu"}
        className="inline-flex animate-in duration-300 fade-in-90 spin-in-270"
      >
        {open ? <IconX className="size-5" /> : <IconMenu2 className="size-5" />}
      </span>
    </Button>
  );
}
