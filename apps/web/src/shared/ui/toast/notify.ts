import {
  type InterpolationParams,
  type TranslationKey,
  translate,
} from "@shared/i18n";
import { languageStore } from "@shared/i18n/runtime";

import { toast } from "./toast-manager";

export interface NotifyOptions {
  readonly params?: InterpolationParams;
  readonly description?: string;
  readonly timeout?: number;
  readonly action?: {
    readonly label: TranslationKey;
    readonly run: () => void;
  };
}

/** Shows a toast in the current language, also from outside React. */
export function notify(
  type: "success" | "info" | "warning" | "error",
  title: TranslationKey,
  { params, description, timeout, action }: NotifyOptions = {},
): void {
  const language = languageStore.getSnapshot();

  toast.add({
    type,
    title: translate(title, language, params),
    description,
    ...(timeout === undefined ? {} : { timeout }),
    priority: type === "error" ? "high" : "low",
    ...(action === undefined
      ? {}
      : {
          actionProps: {
            children: translate(action.label, language),
            onClick: action.run,
          },
        }),
  });
}
