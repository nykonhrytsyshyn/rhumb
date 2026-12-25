import type { ComponentProps, JSX } from "react";

import { cn } from "@shared/lib/cn";

export interface ThemedImageProps extends Omit<ComponentProps<"img">, "src"> {
  readonly light: string;
  readonly dark: string;
  readonly alt: string;
}

/** A picture with its own file for each theme; only one of the two shows. */
export function ThemedImage({
  light,
  dark,
  alt,
  className,
  ...props
}: ThemedImageProps): JSX.Element {
  return (
    <>
      <img
        {...props}
        src={light}
        alt={alt}
        className={cn(className, "dark:hidden")}
      />
      <img
        {...props}
        src={dark}
        alt={alt}
        className={cn("hidden", className, "dark:block")}
      />
    </>
  );
}
