import type { JSX } from "react";

import { Dialog } from "@base-ui/react/dialog";
import { useRouterState } from "@tanstack/react-router";

import { stripLanguagePrefix, useT } from "@shared/i18n";

import { MENU_CARDS } from "../../../config/menu-cards";
import { NavMenuBackdrop } from "./backdrop";
import { NavMenuCard } from "./card";
import { NavMenuControls } from "./controls";
import { NavMenuSourceCard } from "./source-card";

export interface NavMenuProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly host: HTMLElement | null;
}

function withSlash(path: string): string {
  return path.endsWith("/") ? path : `${path}/`;
}

export function NavMenu({
  open,
  onOpenChange,
  host,
}: NavMenuProps): JSX.Element {
  const t = useT();
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const current = withSlash(stripLanguagePrefix(pathname));

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal container={host ?? undefined}>
        {/* Backdrop */}
        <Dialog.Backdrop className="fixed inset-0 z-raised bg-background/60 backdrop-blur-md transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0 max-sm:hidden">
          <NavMenuBackdrop />
        </Dialog.Backdrop>

        {/* Menu panel */}
        <Dialog.Popup className="fixed inset-y-0 right-0 z-raised flex w-full flex-col overflow-y-auto border-x bg-background pt-(--top-inset) shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none data-ending-style:translate-x-full data-starting-style:translate-x-full sm:w-2/3 lg:w-1/2">
          <Dialog.Title className="sr-only">{t("site.nav.menu")}</Dialog.Title>

          <div className="flex flex-1 flex-col pt-4 max-sm:pb-24 sm:pt-20">
            {/* Header */}
            <p className="px-5 pb-4 text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
              {t("site.menu.title")}
            </p>

            {/* Menu cards */}
            <div className="relative grid grid-cols-2 divide-x divide-y border-y 2xl:grid-cols-3">
              {MENU_CARDS.map((card, index) => (
                <NavMenuCard
                  key={card.id}
                  card={card}
                  index={index}
                  active={withSlash(card.path) === current}
                  onNavigate={() => {
                    onOpenChange(false);
                  }}
                />
              ))}
            </div>

            {/* Footer */}
            <div className="mt-auto border-t max-sm:border-b">
              <NavMenuSourceCard />
              <NavMenuControls
                onSearch={() => {
                  onOpenChange(false);
                }}
              />
            </div>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
