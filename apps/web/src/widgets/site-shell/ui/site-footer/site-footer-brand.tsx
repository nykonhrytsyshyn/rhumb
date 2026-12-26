import type { JSX } from "react";

import { SITE } from "@shared/config/site";
import { useT } from "@shared/i18n";
import { ThemedImage } from "@shared/ui/themed-image";

export function SiteFooterBrand(): JSX.Element {
  const t = useT();

  return (
    <div className="flex flex-col gap-4 p-6 md:col-span-2 md:p-8">
      <ThemedImage
        light="/assets/logo/text-light.webp"
        dark="/assets/logo/text-dark.webp"
        alt={SITE.name}
        width={2211}
        height={364}
        className="h-8 w-auto self-start"
      />

      <p className="max-w-xs text-muted-foreground">
        {t("site.footer.tagline")}
      </p>
    </div>
  );
}
