import type { JSX } from "react";

import { Link } from "@tanstack/react-router";

import { cn } from "@shared/lib/cn";

import type { DocsNavGroup } from "./docs-nav-group";

export interface DocsLayoutNavListProps {
  readonly groups: readonly DocsNavGroup[];
  readonly onNavigate?: () => void;
}

export function DocsLayoutNavList({
  groups,
  onNavigate,
}: DocsLayoutNavListProps): JSX.Element {
  return (
    <div className="flex flex-col gap-6">
      {groups.map((group) => (
        <div key={group.title} className="flex flex-col">
          <h2 className="mb-1 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
            {group.title}
          </h2>

          {group.items.map((item) => (
            <Link
              key={item.key}
              to={item.to}
              onClick={onNavigate}
              aria-current={item.active ? "page" : undefined}
              className={cn(
                "border-l py-1.5 pl-3 text-sm transition-colors",
                item.active
                  ? "border-foreground font-medium text-foreground"
                  : "text-muted-foreground hover:border-foreground/40 hover:text-foreground",
              )}
            >
              {item.title}
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}
