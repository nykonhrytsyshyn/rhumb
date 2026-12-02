import type { JSX } from "react";

import { IconArrowLeft } from "@tabler/icons-react";
import { useCanGoBack, useRouter } from "@tanstack/react-router";

import { useT } from "@shared/i18n";
import { Button } from "@shared/ui/button";

import { useLocalizedPath } from "../../model/use-localized-path";

export interface NavBackButtonProps {
  /** Where to go when there is nothing in the history to go back to. */
  readonly fallback: string;
}

export function NavBackButton({ fallback }: NavBackButtonProps): JSX.Element {
  const t = useT();
  const router = useRouter();
  const localize = useLocalizedPath();
  const canGoBack = useCanGoBack();

  return (
    <Button
      variant="outline-blurred"
      aria-label={t("site.nav.back")}
      onClick={() => {
        if (canGoBack) {
          window.history.back();
        } else {
          void router.navigate({ href: localize(fallback) });
        }
      }}
      className="h-14 gap-3 rounded-full px-6"
    >
      <IconArrowLeft className="size-5" />
      <span className="max-sm:sr-only">{t("site.nav.back")}</span>
    </Button>
  );
}
