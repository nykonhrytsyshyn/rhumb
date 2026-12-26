import type { ComponentProps, JSX } from "react";

import { Input as InputPrimitive } from "@base-ui/react/input";

import { cn } from "@shared/lib/cn";

import { type InputVariantsProps, inputVariants } from "./input.styles";

export interface InputProps
  extends ComponentProps<"input">, InputVariantsProps {}

export function Input({
  className,
  type,
  placement = "floating",
  ...props
}: InputProps): JSX.Element {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(inputVariants({ placement, className }))}
      {...props}
    />
  );
}
