import { type JSX, useLayoutEffect, useRef, useState } from "react";

import type { TocHeading } from "*.md";

import { cn } from "@shared/lib/cn";

export interface ArticleTocListProps {
  readonly headings: readonly TocHeading[];
  readonly activeIds: ReadonlySet<string>;
  readonly onSelect?: () => void;
}

export function ArticleTocList({
  headings,
  activeIds,
  onSelect,
}: ArticleTocListProps): JSX.Element {
  const ref = useRef<HTMLUListElement>(null);
  const [indicator, setIndicator] = useState({ top: 0, height: 0 });
  const key = [...activeIds].join("|");

  useLayoutEffect(() => {
    const active = ref.current?.querySelectorAll<HTMLElement>(
      '[aria-current="location"]',
    );
    const first = active?.[0];
    const last = active?.[active.length - 1];

    setIndicator(
      first && last
        ? {
            top: first.offsetTop,
            height: last.offsetTop + last.offsetHeight - first.offsetTop,
          }
        : { top: 0, height: 0 },
    );
  }, [key, headings]);

  return (
    <ul ref={ref} className="relative flex flex-col border-l border-border/40">
      <li
        aria-hidden="true"
        className="absolute -left-px w-0.5 bg-primary transition-all duration-300 ease-out"
        style={indicator}
      />

      {headings.map((heading) => (
        <li key={heading.id}>
          <a
            href={`#${heading.id}`}
            aria-current={activeIds.has(heading.id) ? "location" : undefined}
            onClick={(event) => {
              event.preventDefault();
              document
                .getElementById(heading.id)
                ?.scrollIntoView({ behavior: "smooth" });
              onSelect?.();
            }}
            className={cn(
              "block py-1.5 text-sm leading-snug transition-colors duration-300",
              heading.level >= 3 ? "pl-8" : "pl-5",
              activeIds.has(heading.id)
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {heading.text}
          </a>
        </li>
      ))}
    </ul>
  );
}
