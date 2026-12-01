import type { JSX } from "react";

import type { TocHeading } from "*.md";

import { useT } from "@shared/i18n";
import { cn } from "@shared/lib/cn";

import { useActiveHeading } from "../model/use-active-heading";

export interface DocsTocProps {
  readonly headings: readonly TocHeading[];
}

function flatten(headings: readonly TocHeading[]): readonly TocHeading[] {
  return headings.flatMap((heading) => [heading, ...flatten(heading.children)]);
}

export function DocsToc({ headings }: DocsTocProps): JSX.Element | null {
  const t = useT();
  const items = flatten(headings).filter((heading) => heading.level <= 3);
  const active = useActiveHeading(items.map((item) => item.id));

  return (
    <nav
      aria-label={t("site.docs.toc")}
      className="sticky top-12 hidden max-h-[calc(100dvh-3rem)] overflow-y-auto border-l p-6 xl:block"
    >
      {items.length > 0 && (
        <>
          <h2 className="mb-3 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
            {t("site.docs.toc")}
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
