import type { JSX, ReactNode } from "react";

import { cn } from "@shared/lib/cn";

import type { LandingSectionId } from "../config/sections";

export interface SectionFrameProps {
  readonly id: LandingSectionId;
  readonly children: ReactNode;
  readonly className?: string;
  readonly last?: boolean;
}

export function SectionFrame({
  id,
  children,
  className,
  last = false,
}: SectionFrameProps): JSX.Element {
  return (
    <section
      id={id}
      data-landing-section={id}
      className={cn("relative scroll-mt-12", !last && "lg:border-b")}
    >
      <div className={cn("mx-auto max-w-7xl lg:border-x", className)}>
        {children}
      </div>
    </section>
  );
}
