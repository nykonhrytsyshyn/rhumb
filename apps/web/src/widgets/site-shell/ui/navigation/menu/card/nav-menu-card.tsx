import type { JSX } from "react";

import { IconArrowUpRight } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";

import { useLocalizedPath, useT } from "@shared/i18n";
import { cn } from "@shared/lib/cn";

import type { MenuCard } from "../../../../config/menu-cards";
import { NavMenuCardArt } from "./nav-menu-card-art";

export interface NavMenuCardProps {
  readonly card: MenuCard;
  readonly index: number;
  readonly active: boolean;
  readonly onNavigate: () => void;
}

export function NavMenuCard({
  card,
  index,
  active,
  onNavigate,
}: NavMenuCardProps): JSX.Element {
  const t = useT();
  const localize = useLocalizedPath();

  return (
    <Link
      to={localize(card.path)}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      style={{ animationDelay: `${String(120 + index * 55)}ms` }}
      className={cn(
        "group relative isolate flex animate-in flex-col justify-between overflow-hidden bg-background p-5 transition-colors duration-300 fade-in-0 fill-mode-both slide-in-from-bottom-3 hover:bg-muted",
        card.wide === true ? "col-span-2 aspect-2/1" : "aspect-square",
        card.primary === true &&
          "bg-foreground text-background hover:bg-foreground/90",
      )}
    >
      <div className="relative z-top flex items-start justify-between gap-3">
        <span className="text-[10px] tracking-[0.14em] uppercase opacity-60">
          {active && t("site.menu.here")}
        </span>

        <IconArrowUpRight className="size-4 shrink-0 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
      </div>

      <NavMenuCardArt image={card.image} primary={card.primary === true} />

      <div className="relative z-top flex flex-col gap-1.5">
        <h3 className="text-xl font-semibold tracking-tight">
          {t(card.title)}
        </h3>

        <p
          className={cn(
            "text-sm",
            card.primary === true
              ? "text-background/70"
              : "text-muted-foreground",
          )}
        >
          {t(card.text)}
        </p>
      </div>
    </Link>
  );
}
