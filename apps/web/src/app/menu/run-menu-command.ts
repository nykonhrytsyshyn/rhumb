import { getCurrentWindow } from "@tauri-apps/api/window";

import { agentActions } from "@shared/agent";
import { SITE } from "@shared/config/site";
import { paletteStore } from "@shared/lib/command-palette";
import { openExternal } from "@shared/lib/open-external";
import { openSavesFolder } from "@shared/lib/saves-folder";

import { router } from "../router/router";

const COMMANDS = {
  export: () => void agentActions.invoke("export_run", { action: "download" }),
  "copy-svg": () =>
    void agentActions.invoke("export_run", { action: "copy-svg" }),
  palette: () => {
    paletteStore.setOpen(true);
  },
  editor: () => void router.navigate({ to: "/" }),
  docs: () => void router.navigate({ to: "/docs" }),
  about: () => void router.navigate({ to: "/about" }),
  "saves-folder": () => void openSavesFolder(),
  repository: () => {
    openExternal(SITE.repositoryUrl);
  },
  fullscreen: () => {
    const window = getCurrentWindow();
    void window.isFullscreen().then((on) => window.setFullscreen(!on));
  },
  quit: () => void getCurrentWindow().close(),
};

export type MenuCommand = keyof typeof COMMANDS;

export function runMenuCommand(command: string): void {
  if (command in COMMANDS) {
    COMMANDS[command as MenuCommand]();
  }
}
