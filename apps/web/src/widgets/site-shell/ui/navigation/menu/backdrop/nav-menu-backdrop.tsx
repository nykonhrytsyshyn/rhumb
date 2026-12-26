import type { JSX } from "react";

import { useT } from "@shared/i18n";
import { FlowLines } from "@shared/ui/flow-lines";

export function NavMenuBackdrop(): JSX.Element {
  const t = useT();

  return (
    <div className="relative flex min-h-dvh w-1/3 items-center justify-center overflow-hidden lg:w-1/2 lg:px-8">
      <FlowLines className="opacity-80" />

      <img
        src="/assets/logo/logo-text-light.webp"
        alt={t("common.app.name")}
        width={1881}
        height={346}
        className="relative h-auto w-full max-w-lg max-lg:h-full max-lg:w-auto max-lg:-rotate-90 dark:hidden"
      />
      <img
        src="/assets/logo/logo-text-dark.webp"
        alt=""
        width={1881}
        height={346}
        className="relative hidden h-auto w-full max-w-lg max-lg:h-full max-lg:w-auto max-lg:-rotate-90 dark:block"
      />
    </div>
  );
}
