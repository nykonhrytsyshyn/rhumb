import type { JSX } from "react";

import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";

import { cn } from "@shared/lib/cn";

import type { DocsPagerEntry } from "./docs-pager-entry";

export interface DocsLayoutPagerCellProps {
  readonly entry: DocsPagerEntry | undefined;
  readonly label: string;
  readonly direction: "previous" | "next";
}

export function DocsLayoutPagerCell({
  entry,
  label,
  direction,
}: DocsLayoutPagerCellProps): JSX.Element {
  if (entry === undefined) {
    return <span />;
  }

  const isNext = direction === "next";

  return (
    <Link
      to={entry.to}
      className={cn(
        "group flex flex-col gap-1 border-t p-6 transition-colors hover:bg-muted",
        isNext ? "text-right" : "text-left",
      )}
    >
      <span
        className={cn(
          "flex items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase",
          isNext ? "justify-end" : "justify-start",
        )}
      >
        {!isNext && <IconArrowLeft className="size-3.5" />}
        {label}
        {isNext && <IconArrowRight className="size-3.5" />}
      </span>

      <span className="font-medium">{entry.title}</span>
    </Link>
  );
}
