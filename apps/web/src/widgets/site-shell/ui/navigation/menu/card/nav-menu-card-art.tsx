import type { JSX } from "react";

import { cn } from "@shared/lib/cn";

export interface NavMenuCardArtProps {
  readonly image: string;
  readonly primary: boolean;
}

/** The picture of a menu card, faded out under its text. */
export function NavMenuCardArt({
  image,
  primary,
}: NavMenuCardArtProps): JSX.Element {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-4 bottom-[10%] z-base flex items-center justify-end"
      >
        <div className="aspect-square h-full translate-x-[15%] translate-y-[5%]">
          <img
            src={image}
            alt=""
            width={512}
            height={512}
            className="size-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-raised h-2/5 mask-[linear-gradient(to_bottom,transparent_0%,black_65%)] backdrop-blur-sm"
      />
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 z-raised h-1/2 mask-[linear-gradient(to_bottom,transparent_0%,black_75%)] backdrop-blur-xl transition-colors duration-300",
          primary
            ? "bg-foreground/30 group-hover:bg-foreground/35"
            : "bg-background/30 group-hover:bg-muted/35",
        )}
      />
    </>
  );
}
