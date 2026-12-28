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
  label: Item["label"],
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
    label: "common.menu.file",
    items: [
      item("common.menu.exportDiagram", "export", IconDownload, {
        shortcut: KEYS.export,
      }),
      item("common.menu.copySvg", "copy-svg", IconCode, {
        shortcut: KEYS.copySvg,
      }),
      item("common.menu.savesFolder", "saves-folder", IconFolderOpen, {
        separated: true,
      }),
      item("common.menu.exit", "quit", IconPower, { separated: true }),
    ],
  },
  {
    label: "common.menu.view",
    items: [
      item("common.menu.palette", "palette", IconCommand, {
        shortcut: SHORTCUTS.palette,
      }),
      item("common.menu.editor", "editor", IconPencil, {
        shortcut: KEYS.editor,
      }),
      item("common.menu.docs", "docs", IconBook, { shortcut: KEYS.docs }),
      item("common.menu.fullscreen", "fullscreen", IconArrowsMaximize, {
        shortcut: KEYS.fullscreen,
        separated: true,
      }),
    ],
  },
  {
    label: "common.menu.help",
    items: [
      item("common.menu.about", "about", IconInfoCircle),
      item("common.menu.source", "repository", IconBrandGithub),
    ],
  },
];
