import type { JSX } from "react";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { IconX } from "@tabler/icons-react";

import { Button } from "@shared/ui/button";

import { Toast } from "./toast";
import { ToastIcon } from "./toast-icon";

export interface ToastListProps {
  readonly closeLabel: string;
}

export function ToastList({ closeLabel }: ToastListProps): JSX.Element[] {
  const { toasts } = ToastPrimitive.useToastManager();

  return toasts.map((item) => (
    <Toast key={item.id} toast={item}>
      <ToastPrimitive.Content
        data-slot="toast-content"
        className="flex h-full items-center gap-3 overflow-hidden py-3 pr-3 pl-4 transition-opacity duration-200 data-behind:opacity-0 data-expanded:opacity-100"
      >
        <ToastIcon type={item.type} />

        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <ToastPrimitive.Title className="text-sm font-medium" />
          <ToastPrimitive.Description className="truncate text-xs text-muted-foreground" />
        </div>

        <ToastPrimitive.Action
          render={<Button variant="outline" size="xs" />}
        />

        <ToastPrimitive.Close
          aria-label={closeLabel}
          render={<Button variant="ghost" size="icon-xs" />}
        >
          <IconX />
        </ToastPrimitive.Close>
      </ToastPrimitive.Content>
    </Toast>
  ));
}
