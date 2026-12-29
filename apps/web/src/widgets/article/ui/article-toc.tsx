import { type JSX, useState } from "react";

import type { TocHeading } from "*.md";
import { IconAlignLeft, IconChevronDown } from "@tabler/icons-react";

import { cn } from "@shared/lib/cn";
import { Button } from "@shared/ui/button";
import { Collapsible, CollapsibleContent } from "@shared/ui/collapsible";

import { useArticleToc } from "../model/use-article-toc";
import { ArticleTocList } from "./article-toc-list";

export interface ArticleTocProps {
  readonly headings: readonly TocHeading[];
  readonly label: string;
}

export function ArticleToc({ headings, label }: ArticleTocProps): JSX.Element {
  const [open, setOpen] = useState(false);
  const items = flatten(headings);
  const activeIds = useArticleToc(items.map((item) => item.id));

  const title = (
    <span className="flex items-center gap-3 py-3 text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
      <IconAlignLeft className="size-4" />
      {label}
    </span>
  );

  return (
    <>
      {/* Phones and tablets: pinned to the top, slides down */}
      <div className="pointer-events-none fixed inset-x-0 top-(--top-inset) z-chrome lg:hidden">
        <Collapsible open={open} onOpenChange={setOpen}>
          <CollapsibleContent className="pointer-events-auto border-b bg-background px-5 pt-[calc(env(safe-area-inset-top,0px)+1rem)] pb-3 sm:pt-20">
            <nav aria-label={label}>
              {title}
              <div className="max-h-[50dvh] overflow-y-auto">
                <ArticleTocList
                  headings={items}
                  activeIds={activeIds}
                  onSelect={() => {
                    setOpen(false);
                  }}
                />
              </div>
            </nav>
          </CollapsibleContent>
        </Collapsible>

        <div className="relative flex justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-15 mask-[linear-gradient(to_bottom,black,transparent)] backdrop-blur-md"
          />
          <Button
            variant="text"
            aria-label={label}
            aria-expanded={open}
            onClick={() => {
              setOpen((value) => !value);
            }}
            className="pointer-events-auto relative h-10 w-20"
          >
            <IconChevronDown
              className={cn(
                "size-6 transition-transform duration-300",
                open && "rotate-180",
              )}
            />
          </Button>
        </div>
      </div>

      {/* The wrapper is the grid column, so the list can stick inside it */}
      <div className="max-lg:hidden">
        <nav
          aria-label={label}
          className="sticky top-(--top-inset) max-h-[calc(100dvh-var(--top-inset))] overflow-y-auto p-6 pt-24"
        >
          {title}
          <ArticleTocList headings={items} activeIds={activeIds} />
        </nav>
      </div>
    </>
  );
}

function flatten(headings: readonly TocHeading[]): readonly TocHeading[] {
  return headings.flatMap((heading) => [heading, ...flatten(heading.children)]);
}
