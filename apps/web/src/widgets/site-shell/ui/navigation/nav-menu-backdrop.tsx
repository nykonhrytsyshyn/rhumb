import type { JSX } from "react";

import { useT } from "@shared/i18n";
import { FlowLines } from "@shared/ui/flow-lines";

export function NavMenuBackdrop(): JSX.Element {
  const t = useT();

  return (
    <div className="relative flex min-h-dvh w-1/3 items-center justify-center overflow-hidden px-8 lg:w-1/2">
      <FlowLines className="opacity-80" />

      <img
        src="/assets/logo/logo-text-light.png"
        alt={t("common.app.name")}
        width={1900}
        height={454}
        className="relative h-auto w-full max-w-lg dark:hidden"
      />
      <img
        src="/assets/logo/logo-text-dark.png"
        alt=""
        width={2850}
        height={681}
        className="relative hidden h-auto w-full max-w-lg dark:block"
      />
    </div>
  );
}
