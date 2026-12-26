import type { JSX } from "react";

import { cn } from "@shared/lib/cn";
import { Reveal } from "@shared/ui/reveal";

export interface LandingSectionTitleProps {
  readonly title: string;
  readonly accent: string;
  readonly text: string;
  readonly side?: "left" | "center" | "right";
  readonly className?: string;
}

export function LandingSectionTitle({
  title,
  accent,
  text,
  side = "left",
  className,
}: LandingSectionTitleProps): JSX.Element {
  return (
    <Reveal
      className={cn(
        "flex max-w-3xl flex-col gap-6 px-6 py-14 md:px-10 md:py-20",
        side === "left" && "items-start text-left",
        side === "center" && "items-center text-center",
        side === "right" && "items-end text-right",
        className,
      )}
    >
      <h2 className="text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl md:text-6xl">
        {title}{" "}
        <span className="inline-block bg-foreground px-3 text-background">
          {accent}
        </span>
      </h2>

      <p className="max-w-2xl text-base text-muted-foreground md:text-lg">
        {text}
      </p>
    </Reveal>
  );
}
