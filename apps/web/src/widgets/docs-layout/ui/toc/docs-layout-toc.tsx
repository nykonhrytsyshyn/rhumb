import type { JSX } from "react";

import type { TocHeading } from "*.md";

import { cn } from "@shared/lib/cn";

import { flattenHeadings } from "../../lib/flatten-headings";
import { useActiveHeading } from "../../model/use-active-heading";

export interface DocsLayoutTocProps {
  readonly headings: readonly TocHeading[];
  readonly label: string;
}

export function DocsLayoutToc({
  headings,
  label,
}: DocsLayoutTocProps): JSX.Element {
  const items = flattenHeadings(headings).filter(
    (heading) => heading.level <= 3,
  );
  const active = useActiveHeading(items.map((item) => item.id));

  return (
    <nav
      aria-label={label}
      className="sticky top-(--top-inset) hidden max-h-[calc(100dvh-var(--top-inset))] overflow-y-auto border-l p-6 pt-24 xl:block"
    >
      {items.length > 0 && (
        <>
          <h2 className="mb-3 text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
            {label}
          </h2>

          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={cn(
                    "block border-l py-1 text-[13px] leading-snug transition-colors",
                    item.level === 3 ? "pl-6" : "pl-3",
                    active === item.id
                      ? "border-foreground font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.text}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </nav>
  );
}
