import { type JSX, useId } from "react";

import { useT } from "@shared/i18n";
import { SettingRow } from "@shared/ui/setting-row";
import { Switch } from "@shared/ui/switch";

import type { DeveloperMode } from "../../../../model/use-developer-mode";

export interface DevModeSettingProps {
  readonly developer: DeveloperMode;
}

export function DevModeSetting({
  developer,
}: DevModeSettingProps): JSX.Element {
  const t = useT();
  const id = useId();

  return (
    <SettingRow
      title={t("editor.config.other.developer")}
      description={
        developer.locked
          ? t("editor.config.other.developerLocked")
          : t("editor.config.other.developerHint")
      }
      htmlFor={id}
    >
      <Switch
        id={id}
        checked={developer.enabled}
        disabled={developer.locked}
        onCheckedChange={developer.setEnabled}
      />
    </SettingRow>
  );
}
