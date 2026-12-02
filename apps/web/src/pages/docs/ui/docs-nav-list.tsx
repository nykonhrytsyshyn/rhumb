import type { JSX } from "react";

import { Link } from "@tanstack/react-router";

import { useLocalizedPath } from "@widgets/site-shell";

import { cn } from "@shared/lib/cn";

import type { DocGroup } from "../lib/doc-entry";
import { docPath } from "../lib/doc-path";

export interface DocsNavListProps {
  readonly groups: readonly DocGroup[];
  readonly current: string;
  readonly onNavigate?: () => void;
}

export function DocsNavList({
  groups,
  current,
  onNavigate,
}: DocsNavListProps): JSX.Element {
  const localize = useLocalizedPath();

  return (
    <div className="flex flex-col gap-6">
      {groups.map((group) => (
        <div key={group.title} className="flex flex-col">
          <h2 className="mb-1 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
            {group.title}
          </h2>

          {group.entries.map((entry) => {
            const active = entry.slug === current;

            return (
              <Link
                key={entry.slug}
                to={localize(docPath(entry.slug))}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "border-l py-1.5 pl-3 text-sm transition-colors",
                  active
                    ? "border-foreground font-medium text-foreground"
                    : "text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                )}
              >
                {entry.title}
              </Link>
            );
          })}
        </div>
      ))}
    </div>
  );
}
