import type { JSX } from "react";

import {
  IconChecklist,
  IconCopy,
  IconDownload,
  IconExternalLink,
  IconPencil,
  IconTrash,
} from "@tabler/icons-react";

import { SHORTCUTS } from "@shared/config/shortcuts";
import { useT } from "@shared/i18n";
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
} from "@shared/ui/dropdown-menu";
import { ShortcutKeys } from "@shared/ui/shortcut-keys";

import {
  type DiagramLibraryCardDetails,
  DiagramLibraryCardInfo,
} from "./diagram-library-card-details";

export interface DiagramLibraryCardMenuItemsProps {
  readonly details: DiagramLibraryCardDetails;
  readonly onOpen?: () => void;
  readonly onSelect?: () => void;
  readonly onRename: () => void;
  readonly onDuplicate: () => void;
  readonly onDownload: () => void;
  readonly onDelete: () => void;
}

export function DiagramLibraryCardMenuItems({
  details,
  onOpen,
  onSelect,
  onRename,
  onDuplicate,
  onDownload,
  onDelete,
}: DiagramLibraryCardMenuItemsProps): JSX.Element {
  const t = useT();

  return (
    <>
      {onOpen === undefined ? null : (
        <DropdownMenuItem onClick={onOpen}>
          <IconExternalLink /> {t("common.shortcuts.open")}
        </DropdownMenuItem>
      )}

      {onSelect === undefined ? null : (
        <>
          <DropdownMenuItem onClick={onSelect}>
            <IconChecklist /> {t("editor.library.selectOne")}
          </DropdownMenuItem>

          <DropdownMenuSeparator />
        </>
      )}

      <DropdownMenuItem onClick={onRename}>
        <IconPencil /> {t("editor.library.rename")}
        <DropdownMenuShortcut>
          <ShortcutKeys shortcut={SHORTCUTS.rename} />
        </DropdownMenuShortcut>
      </DropdownMenuItem>

      <DropdownMenuItem onClick={onDuplicate}>
        <IconCopy /> {t("editor.library.duplicate")}
        <DropdownMenuShortcut>
          <ShortcutKeys shortcut={SHORTCUTS.duplicate} />
        </DropdownMenuShortcut>
      </DropdownMenuItem>

      <DropdownMenuItem onClick={onDownload}>
        <IconDownload /> {t("editor.library.download")}
      </DropdownMenuItem>

      <DropdownMenuSeparator />

      <DropdownMenuItem variant="destructive" onClick={onDelete}>
        <IconTrash /> {t("editor.library.delete")}
        <DropdownMenuShortcut>
          <ShortcutKeys shortcut={SHORTCUTS.remove} />
        </DropdownMenuShortcut>
      </DropdownMenuItem>

      <DropdownMenuSeparator />

      <DiagramLibraryCardInfo details={details} />
    </>
  );
}
