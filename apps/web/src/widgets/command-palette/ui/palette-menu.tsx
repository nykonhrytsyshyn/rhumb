import { type JSX, useSyncExternalStore } from "react";

import { IconCheck } from "@tabler/icons-react";

import { useT } from "@shared/i18n";
import { paletteStore } from "@shared/lib/command-palette";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@shared/ui/command";
import { ShortcutKeys } from "@shared/ui/shortcut-keys";

import { useAppCommands } from "../model/use-app-commands";

export function PaletteMenu(): JSX.Element {
  const t = useT();
  const contributions = useSyncExternalStore(
    paletteStore.subscribe,
    paletteStore.getContributions,
  );
  const pages = [...contributions.values()].sort((a, b) => a.order - b.order);
  const app = useAppCommands((language) => {
    pages.forEach((page) => page.onLanguage?.(language));
  });
  const groups = [...pages.flatMap((page) => page.groups), ...app];

  return (
    <Command label={t("common.palette.title")} loop>
      <CommandInput placeholder={t("common.palette.placeholder")} />

      <CommandList className="sm:pointer-fine:h-[min(28rem,60dvh)] sm:pointer-fine:max-h-none">
        <CommandEmpty>{t("common.palette.empty")}</CommandEmpty>

        {groups.map(({ heading, commands }) =>
          commands.length === 0 ? null : (
            <CommandGroup key={heading} heading={heading}>
              {commands.map((command) => (
                <CommandItem
                  key={command.id}
                  value={command.id}
                  keywords={[command.label, heading]}
                  disabled={command.disabled ?? false}
                  onSelect={() => {
                    paletteStore.setOpen(false);
                    command.run();
                  }}
                >
                  {command.icon}
                  <span className="truncate">{command.label}</span>

                  {command.checked === true && (
                    <IconCheck className="ml-auto" />
                  )}
                  {command.shortcut !== undefined && (
                    <CommandShortcut>
                      <ShortcutKeys shortcut={command.shortcut} />
                    </CommandShortcut>
                  )}
                </CommandItem>
              ))}
            </CommandGroup>
          ),
        )}
      </CommandList>
    </Command>
  );
}
