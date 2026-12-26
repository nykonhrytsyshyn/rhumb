import type { JSX, ReactNode } from "react";

import { Link } from "@tanstack/react-router";

import { cn } from "@shared/lib/cn";
import { isFilePath } from "@shared/lib/is-file-path";
import { Button, type ButtonProps } from "@shared/ui/button";

export interface LandingSectionCtaProps extends Pick<
  ButtonProps,
  "placement" | "divider"
> {
  readonly to: string;
  readonly children: ReactNode;
  readonly primary?: boolean;
  readonly className?: string;
}

const LINK = "inline-flex h-12 w-full items-center justify-center gap-3 px-6";

export function LandingSectionCta({
  to,
  children,
  primary = false,
  className,
  placement,
  divider,
}: LandingSectionCtaProps): JSX.Element {
  return (
    <Button
      size="xs"
      placement={placement}
      divider={divider}
      variant={primary ? "default" : "outline-blurred"}
      className={cn("h-12 p-0 tracking-[0.14em] uppercase", className)}
    >
      {isFilePath(to) || /^https?:/.test(to) ? (
        <a href={to} className={LINK}>
          {children}
        </a>
      ) : (
        <Link to={to} className={LINK}>
          {children}
        </Link>
      )}
    </Button>
  );
}
