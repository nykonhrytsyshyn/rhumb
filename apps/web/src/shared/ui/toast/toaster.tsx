import { type JSX, useSyncExternalStore } from "react";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";

import { ToastList } from "./toast-list";
import { toast } from "./toast-manager";

function subscribe(listener: () => void): () => void {
  document.addEventListener("fullscreenchange", listener);

  return () => {
    document.removeEventListener("fullscreenchange", listener);
  };
}

export interface ToasterProps {
  readonly closeLabel: string;
}

/** Toasts: top centre on phones, bottom right on wide screens. */
export function Toaster({ closeLabel }: ToasterProps): JSX.Element {
  const container = useSyncExternalStore(
    subscribe,
    () => document.fullscreenElement,
  );

  return (
    <ToastPrimitive.Provider toastManager={toast}>
      <ToastPrimitive.Portal
        {...(container instanceof HTMLElement ? { container } : {})}
      >
        <ToastPrimitive.Viewport className="pointer-events-none fixed inset-x-4 top-[calc(var(--top-inset)+env(safe-area-inset-top,0px)+0.75rem)] z-toast mx-auto max-w-sm outline-none [--toast-dir:1] sm:top-auto sm:right-4 sm:bottom-4 sm:left-auto sm:mx-0 sm:w-full sm:[--toast-dir:-1]">
          <ToastList closeLabel={closeLabel} />
        </ToastPrimitive.Viewport>
      </ToastPrimitive.Portal>
    </ToastPrimitive.Provider>
  );
}
