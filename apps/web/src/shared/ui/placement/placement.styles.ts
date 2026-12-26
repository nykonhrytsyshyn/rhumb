/**
 * How a control sits in the layout, for the `cva` of every control that can.
 *
 * `floating` is a control on its own, with its own shape. `docked` is one that
 * is part of a bar, a card or a panel: it gives up its corners and border, and
 * draws at most a `divider` towards its neighbor.
 */
export const PLACEMENT = {
  floating: "",
  docked: "rounded-none border-0",
} as const;

export const DIVIDER = {
  none: "",
  top: "border-t border-border",
  right: "border-r border-border",
  bottom: "border-b border-border",
  left: "border-l border-border",
} as const;
