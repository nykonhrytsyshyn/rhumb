import type { JSX, ReactNode } from "react";

import { cn } from "@shared/lib/cn";
import { CornerPlus } from "@shared/ui/corner-plus";

export interface LandingSectionFrameProps {
  readonly id: string;
  readonly children: ReactNode;
  readonly className?: string;
  readonly last?: boolean;
}

export function LandingSectionFrame({
  id,
  children,
  className,
  last = false,
}: LandingSectionFrameProps): JSX.Element {
  return (
    <section
      id={id}
      data-landing-section={id}
      className={cn("relative", !last && "border-b")}
    >
      <div className={cn("relative mx-auto max-w-7xl xl:border-x", className)}>
        {children}

        {last ? null : (
          <>
            <CornerPlus top="100%" left="-1px" className="max-xl:hidden" />
            <CornerPlus top="100%" left="100%" className="max-xl:hidden" />
          </>
        )}
      </div>
    </section>
  );
}
