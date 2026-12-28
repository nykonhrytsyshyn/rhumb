/**
 * The stacking order of the app.
 *
 * Every name sits above the one before it. To add a layer, write its name where
 * it belongs: the numbers are worked out from the order, and both Tailwind
 * (`z-<name>`) and `cn` learn about it from this file.
 */

/** Layers of the page itself, including everything rendered into `body`. */
export const Z_GLOBAL_LAYERS = [
  "rail",
  "hero",
  "sticky",
  "sheet",
  "chrome",
  "nav",
  "dialog",
  "popup",
  "toast",
  "tooltip",
] as const;

/**
 * Order inside one component. Give the component's root `isolate`, so these
 * never compete with anything outside it.
 */
export const Z_LOCAL_LAYERS = ["behind", "base", "raised", "top"] as const;

export type ZLayer =
  (typeof Z_GLOBAL_LAYERS)[number] | (typeof Z_LOCAL_LAYERS)[number];

/** Room left between global layers, above the local ones. */
const GLOBAL_STEP = 10;

const BASE_INDEX = Z_LOCAL_LAYERS.indexOf("base");

export const Z_INDEX = Object.fromEntries([
  ...Z_LOCAL_LAYERS.map((name, index) => [name, String(index - BASE_INDEX)]),
  ...Z_GLOBAL_LAYERS.map((name, index) => [
    name,
    String((index + 1) * GLOBAL_STEP),
  ]),
]) as Readonly<Record<ZLayer, string>>;

export const Z_LAYERS: readonly ZLayer[] = [
  ...Z_LOCAL_LAYERS,
  ...Z_GLOBAL_LAYERS,
];
