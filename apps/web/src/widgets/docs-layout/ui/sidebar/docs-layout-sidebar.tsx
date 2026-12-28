import { type JSX, useState } from "react";

import { IconChevronDown } from "@tabler/icons-react";

import { cn } from "@shared/lib/cn";

import { DocsLayoutNavList } from "./docs-layout-nav-list";
import type { DocsNavGroup } from "./docs-nav-group";

export interface DocsLayoutSidebarProps {
  readonly groups: readonly DocsNavGroup[];
  readonly label: string;
  readonly menuLabel: string;
}

export function DocsLayoutSidebar({
  groups,
  label,
  menuLabel,
}: DocsLayoutSidebarProps): JSX.Element {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="border-b sm:pt-20 lg:hidden">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => {
            setOpen((value) => !value);
          }}
          className="flex w-full items-center justify-between px-6 py-3 text-[11px] tracking-[0.14em] uppercase"
        >
          {menuLabel}
          <IconChevronDown
            className={cn("size-4 transition-transform", open && "rotate-180")}
          />
        </button>

        {open ? (
          <nav aria-label={label} className="border-t px-6 py-5">
            <DocsLayoutNavList
              groups={groups}
              onNavigate={() => {
                setOpen(false);
              }}
            />
          </nav>
        ) : null}
      </div>

      <nav
        aria-label={label}
        className="sticky top-(--top-inset) hidden h-[calc(100dvh-var(--top-inset))] overflow-y-auto border-r p-6 pt-24 lg:block"
      >
        <DocsLayoutNavList groups={groups} />
      </nav>
    </>
  );
}
