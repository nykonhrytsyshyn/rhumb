import type { JSX } from "react";

import { IconArrowUpRight } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";

import { useT } from "@shared/i18n";
import { cn } from "@shared/lib/cn";

import type { MenuCard } from "../../config/menu-cards";
import { useLocalizedPath } from "../../model/use-localized-path";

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
        "group relative flex animate-in flex-col justify-between overflow-hidden bg-background p-5 transition-colors duration-300 fade-in-0 fill-mode-both slide-in-from-bottom-3 hover:bg-muted",
        card.wide === true ? "col-span-2 aspect-[2/1]" : "aspect-square",
        card.primary === true &&
          "bg-foreground text-background hover:bg-foreground/90",
      )}
    >
      <div className="relative z-20 flex items-start justify-between gap-3">
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase opacity-60">
          {active && t("site.menu.here")}
        </span>

        <IconArrowUpRight className="size-4 shrink-0 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-4 bottom-[10%] z-0 flex items-center justify-end"
      >
        <div className="aspect-square h-full translate-x-[15%] translate-y-[5%]">
          <img
            src={card.image}
            alt=""
            width={512}
            height={512}
            className="size-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-2/5 [mask-image:linear-gradient(to_bottom,transparent_0%,black_65%)] backdrop-blur-sm"
      />
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/2 [mask-image:linear-gradient(to_bottom,transparent_0%,black_75%)] backdrop-blur-xl transition-colors duration-300",
          card.primary === true
            ? "bg-foreground/30 group-hover:bg-foreground/35"
            : "bg-background/30 group-hover:bg-muted/35",
        )}
      />

      <div className="relative z-20 flex flex-col gap-1.5">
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
