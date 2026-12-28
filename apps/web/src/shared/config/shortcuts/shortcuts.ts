export interface Shortcut {
  /** `KeyboardEvent.code` values, so shortcuts work on any keyboard layout. */
  readonly codes: readonly string[];
  /** What the key cap shows, without modifiers. */
  readonly key: string;
  /** Ctrl, or ⌘ on Apple devices. */
  readonly mod?: boolean;
  /** `"any"` ignores Shift, for keys such as `+`. */
  readonly shift?: boolean | "any";
}

export const SHORTCUTS = {
  fit: { codes: ["Digit0", "Numpad0"], key: "0" },
  zoomIn: { codes: ["Equal", "NumpadAdd"], key: "+", shift: "any" },
  zoomOut: { codes: ["Minus", "NumpadSubtract"], key: "−" },
  fullscreen: { codes: ["KeyF"], key: "F" },
  grid: { codes: ["KeyG"], key: "G" },
  panel: { codes: ["BracketLeft"], key: "[" },
  palette: { codes: ["KeyK"], key: "K", mod: true },
  help: { codes: ["Slash"], key: "?", shift: "any" },
  exportSettings: { codes: ["KeyE"], key: "E", mod: true },
  download: { codes: ["KeyS"], key: "S", mod: true },
  rename: { codes: ["F2"], key: "F2" },
  duplicate: { codes: ["KeyD"], key: "D", mod: true },
  remove: { codes: ["Delete", "Backspace"], key: "Del" },
} as const satisfies Readonly<Record<string, Shortcut>>;
