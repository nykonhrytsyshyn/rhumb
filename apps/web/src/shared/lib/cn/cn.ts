import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

import { Z_LAYERS } from "@shared/config/z-layers";

const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "bg-image": ["bg-drafting-grid"],
      z: [{ z: [...Z_LAYERS] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return customTwMerge(clsx(inputs));
}
