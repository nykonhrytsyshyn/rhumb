import type { TitleBarMenu } from "@widgets/title-bar";

import { type MenuCommand, runMenuCommand } from "./run-menu-command";

function item(label: string, command: MenuCommand, shortcut?: string) {
  return {
    label,
    ...(shortcut === undefined ? {} : { shortcut }),
    run: () => {
      runMenuCommand(command);
    },
  };
}

export const MENUS: readonly TitleBarMenu[] = [
  {
    label: "File",
    items: [
      item("Export diagram...", "export", "Ctrl+E"),
      item("Copy as SVG", "copy-svg", "Ctrl+Shift+C"),
      item("Exit", "quit"),
    ],
  },
  {
    label: "View",
    items: [
      item("Editor", "editor", "Ctrl+1"),
      item("Documentation", "docs", "Ctrl+2"),
      item("Full screen", "fullscreen", "F11"),
    ],
  },
  {
    label: "Help",
    items: [item("About Rhumb", "about"), item("Source code", "repository")],
  },
];
