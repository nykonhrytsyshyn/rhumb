import type { JSX, ReactNode } from "react";

import { Dialog } from "@base-ui/react/dialog";
import { IconRestore } from "@tabler/icons-react";

import { cn } from "@shared/lib/cn";
import { Button } from "@shared/ui/button";

const PLACEMENTS = {
  top: "top-[calc(var(--top-inset)+env(safe-area-inset-top)+0.75rem)] left-1/2 -translate-x-1/2",
  bottom:
    "bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] left-1/2 -translate-x-1/2",
  "bottom-right": "right-4 bottom-4",
} as const;

export interface EditOverlayProps {
  readonly open: boolean;
  readonly title: string;
  readonly cancelLabel: string;
  readonly saveLabel: string;
  readonly resetLabel: string;
  readonly resetDisabled: boolean;
  readonly onCancel: () => void;
  readonly onSave: () => void;
  readonly onReset: () => void;
  readonly placement?: keyof typeof PLACEMENTS;
  readonly children: ReactNode;
}

export function EditOverlay({
  open,
  title,
  cancelLabel,
  saveLabel,
  resetLabel,
  resetDisabled,
  onCancel,
  onSave,
  onReset,
  placement,
  children,
}: EditOverlayProps): JSX.Element {
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) {
          onCancel();
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Popup className="fixed inset-0 z-dialog outline-none">
          {children}

          <div
            className={cn(
              "absolute grid w-sm max-w-[calc(100vw-1.5rem)] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-2.5 rounded-2xl border bg-popover p-3 sm:flex sm:w-auto sm:min-w-sm sm:gap-2 sm:p-4",
              placement === undefined
                ? cn(
                    PLACEMENTS.top,
                    "md:top-auto md:right-4 md:bottom-4 md:left-auto md:translate-x-0",
                  )
                : PLACEMENTS[placement],
            )}
          >
            <Dialog.Title className="min-w-0 truncate text-sm font-medium sm:mr-auto sm:pr-2">
              {title}
            </Dialog.Title>

            <Button
              variant="ghost"
              size="icon-sm"
              className="shrink-0"
              aria-label={resetLabel}
              title={resetLabel}
              disabled={resetDisabled}
              onClick={onReset}
            >
              <IconRestore />
            </Button>

            <div className="col-span-2 grid grid-cols-2 gap-2 sm:flex sm:min-w-0">
              <Button
                variant="outline"
                size="sm"
                className="min-w-0"
                title={cancelLabel}
                onClick={onCancel}
              >
                <span className="truncate">{cancelLabel}</span>
              </Button>

              <Button
                size="sm"
                className="min-w-0"
                title={saveLabel}
                onClick={onSave}
              >
                <span className="truncate">{saveLabel}</span>
              </Button>
            </div>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
