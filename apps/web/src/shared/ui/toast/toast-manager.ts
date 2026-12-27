import { Toast as ToastPrimitive } from "@base-ui/react/toast";

/** The one queue of the app: anything can add to it, `Toaster` shows it. */
export const toast = ToastPrimitive.createToastManager();
