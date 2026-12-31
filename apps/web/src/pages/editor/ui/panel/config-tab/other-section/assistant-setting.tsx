import { type JSX, useId } from "react";

import { useT } from "@shared/i18n";
import { Badge } from "@shared/ui/badge";
import { SettingRow } from "@shared/ui/setting-row";
import { Switch } from "@shared/ui/switch";

export function AssistantSetting(): JSX.Element {
  const t = useT();
  const id = useId();

  return (
    <SettingRow
      title={t("editor.config.other.assistant")}
      description={t("editor.config.other.assistantHint")}
      htmlFor={id}
      badge={<Badge variant="outline">{t("editor.config.other.soon")}</Badge>}
    >
      <Switch id={id} checked={false} disabled />
    </SettingRow>
  );
}
