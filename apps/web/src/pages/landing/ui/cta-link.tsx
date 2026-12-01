import type { JSX, ReactNode } from "react";

import { Link } from "@tanstack/react-router";

import { cn } from "@shared/lib/cn";
import { Button } from "@shared/ui/button";

export interface CtaLinkProps {
  readonly to: string;
  readonly children: ReactNode;
  readonly primary?: boolean;
  readonly className?: string;
}

export function CtaLink({
  to,
  children,
  primary = false,
  className,
}: CtaLinkProps): JSX.Element {
  return (
    <Button
      size="xs"
      variant={primary ? "default" : "outline-blurred"}
      className={cn("h-12 p-0 tracking-[0.14em] uppercase", className)}
    >
      <Link
        to={to}
        className="inline-flex h-12 w-full items-center justify-center gap-3 px-6"
      >
        {children}
      </Link>
    </Button>
  );
}
