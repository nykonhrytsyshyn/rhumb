import {
  IconArrowsMaximize,
  IconBook,
  IconBrandGithub,
  IconCode,
  IconCommand,
  IconDownload,
  IconFolderOpen,
  IconInfoCircle,
  IconPencil,
  IconPower,
} from "@tabler/icons-react";

import type { TitleBarMenu } from "@widgets/title-bar";

import { SHORTCUTS, type Shortcut } from "@shared/config/shortcuts";

import { type MenuCommand, runMenuCommand } from "./run-menu-command";

type Item = TitleBarMenu["items"][number];

function item(
  label: string,
  command: MenuCommand,
  icon: Item["icon"],
  extra: { readonly shortcut?: Shortcut; readonly separated?: boolean } = {},
): Item {
  return {
    label,
    icon,
    ...extra,
    run: () => {
      runMenuCommand(command);
    },
  };
}

/** The keys of the desktop menu, handled in `use-native-menu`. */
const KEYS = {
  export: { codes: ["KeyE"], key: "E", mod: true },
  copySvg: { codes: ["KeyC"], key: "C", mod: true, shift: true },
  editor: { codes: ["Digit1"], key: "1", mod: true },
  docs: { codes: ["Digit2"], key: "2", mod: true },
  fullscreen: { codes: ["F11"], key: "F11" },
} as const satisfies Readonly<Record<string, Shortcut>>;

export const MENUS: readonly TitleBarMenu[] = [
  {
    label: "File",
    items: [
      item("Export diagram...", "export", IconDownload, {
        shortcut: KEYS.export,
      }),
      item("Copy as SVG", "copy-svg", IconCode, { shortcut: KEYS.copySvg }),
      item("Open saves folder", "saves-folder", IconFolderOpen, {
        separated: true,
      }),
      item("Exit", "quit", IconPower, { separated: true }),
    ],
  },
  {
    label: "View",
    items: [
      item("Command palette", "palette", IconCommand, {
        shortcut: SHORTCUTS.palette,
      }),
      item("Editor", "editor", IconPencil, { shortcut: KEYS.editor }),
      item("Documentation", "docs", IconBook, { shortcut: KEYS.docs }),
      item("Full screen", "fullscreen", IconArrowsMaximize, {
        shortcut: KEYS.fullscreen,
        separated: true,
      }),
    ],
  },
  {
    label: "Help",
    items: [
      item("About Rhumb", "about", IconInfoCircle),
      item("Source code", "repository", IconBrandGithub),
    ],
  },
];
