import type { JSX } from "react";

import { Link } from "@tanstack/react-router";

import { useLocalizedPath, useT } from "@shared/i18n";
import { Label } from "@shared/ui/label";

import type { DeveloperMode } from "../../../../model/use-developer-mode";
import { AssistantSetting } from "./assistant-setting";
import { DevModeSetting } from "./dev-mode-setting";
import { PanelSizeSetting } from "./panel-size-setting";

export interface OtherSectionProps {
  readonly developer: DeveloperMode;
  readonly onEditLayout: () => void;
}

export function OtherSection({
  developer,
  onEditLayout,
}: OtherSectionProps): JSX.Element {
  const t = useT();
  const localize = useLocalizedPath();

  return (
    <section className="flex flex-col gap-4">
      <Label className="text-xs uppercase">
        {t("editor.config.other.title")}
      </Label>

      <AssistantSetting />
      <DevModeSetting developer={developer} />
      <PanelSizeSetting onEdit={onEditLayout} />

      <Link
        to={localize("/privacy/")}
        className="text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
      >
        {t("editor.config.other.privacy")}
      </Link>
    </section>
  );
}
