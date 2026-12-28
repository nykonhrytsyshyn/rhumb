import type { JSX } from "react";

import type { Shortcut } from "@shared/config/shortcuts";
import type { Language } from "@shared/i18n";

export interface PaletteCommand {
  readonly id: string;
  readonly label: string;
  readonly icon: JSX.Element;
  readonly shortcut?: Shortcut;
  readonly checked?: boolean;
  readonly disabled?: boolean;
  readonly run: () => void;
}

export interface PaletteGroup {
  readonly heading: string;
  readonly commands: readonly PaletteCommand[];
}

export interface PaletteContribution {
  readonly order: number;
  readonly groups: readonly PaletteGroup[];
  readonly onLanguage?: (language: Language) => void;
}
