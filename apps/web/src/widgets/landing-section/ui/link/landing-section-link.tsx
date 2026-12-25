import type { JSX, ReactNode } from "react";

import { IconArrowRight } from "@tabler/icons-react";
import { Link } from "@tanstack/react-router";

export interface LandingSectionLinkProps {
  readonly to: string;
  readonly children: ReactNode;
}

/** The "read more" link at the foot of a section. */
export function LandingSectionLink({
  to,
  children,
}: LandingSectionLinkProps): JSX.Element {
  return (
    <div className="px-6 py-5 md:px-10">
      <Link
        to={to}
        className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] uppercase hover:underline"
      >
        {children}
        <IconArrowRight className="size-4" />
      </Link>
    </div>
  );
}
