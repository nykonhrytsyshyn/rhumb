import type { JSX } from "react";

import type { Shortcut } from "@shared/config/shortcuts";
import { cn } from "@shared/lib/cn";
import { Kbd, KbdGroup } from "@shared/ui/kbd";

export interface ShortcutKeysProps {
  readonly shortcut: Shortcut;
  readonly className?: string;
}

const APPLE =
  typeof navigator !== "undefined" &&
  /Mac|iPhone|iPad/.test(navigator.userAgent);

export function ShortcutKeys({
  shortcut,
  className,
}: ShortcutKeysProps): JSX.Element {
  const keys = [
    ...(shortcut.mod === true ? [APPLE ? "⌘" : "Ctrl"] : []),
    ...(shortcut.shift === true ? [APPLE ? "⇧" : "Shift"] : []),
    shortcut.key,
  ];

  return (
    <KbdGroup className={cn("pointer-coarse:hidden", className)}>
      {keys.map((key) => (
        <Kbd key={key}>{key}</Kbd>
      ))}
    </KbdGroup>
  );
}
