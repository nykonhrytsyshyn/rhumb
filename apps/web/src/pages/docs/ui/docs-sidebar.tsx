import { type JSX, useState } from "react";

import { IconChevronDown } from "@tabler/icons-react";

import { useT } from "@shared/i18n";
import { cn } from "@shared/lib/cn";

import type { DocGroup } from "../lib/doc-entry";
import { DocsNavList } from "./docs-nav-list";

export interface DocsSidebarProps {
  readonly groups: readonly DocGroup[];
  readonly current: string;
}

export function DocsSidebar({
  groups,
  current,
}: DocsSidebarProps): JSX.Element {
  const t = useT();
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="border-b lg:hidden">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => {
            setOpen((value) => !value);
          }}
          className="flex w-full items-center justify-between px-6 py-3 font-mono text-[11px] tracking-[0.14em] uppercase"
        >
          {t("site.docs.menu")}
          <IconChevronDown
            className={cn("size-4 transition-transform", open && "rotate-180")}
          />
        </button>

        {open ? (
          <nav
            aria-label={t("site.docs.sidebar")}
            className="border-t px-6 py-5"
          >
            <DocsNavList
              groups={groups}
              current={current}
              onNavigate={() => {
                setOpen(false);
              }}
            />
          </nav>
        ) : null}
      </div>

      <nav
        aria-label={t("site.docs.sidebar")}
        className="sticky top-12 hidden h-[calc(100dvh-3rem)] overflow-y-auto border-r p-6 lg:block"
      >
        <DocsNavList groups={groups} current={current} />
      </nav>
    </>
  );
}
